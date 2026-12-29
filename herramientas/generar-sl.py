"""Regenerar con python -B herramientas/generar-sl.py RUTA/Content/Python.
El verificador Node usa los JSON guardados y no depende de Unreal ni Python.
"""
import json
import random
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
import sl_motor as motor
import sl_pases as pases
import sl_rival as rival

SEMILLA = 73036
N = 2000


def guardar(nombre, casos):
    ruta = Path(__file__).with_name("sl-" + nombre + ".json")
    with ruta.open("w", encoding="utf8", newline="\n") as f:
        f.write('[\n')
        for i, caso in enumerate(casos):
            if i:
                f.write(',\n')
            json.dump(caso, f, ensure_ascii=False, allow_nan=False, separators=(',', ':'))
        f.write('\n]\n')


def posicion(r):
    return (r.randint(-1130, 1400), r.randint(-860, 860))


def jugadas():
    r = random.Random(SEMILLA)
    for n in range(N):
        propios = {f'Player_L_MID{i}': posicion(r) for i in range(r.randint(4, 11))}
        rivales = [dict(id=f'Player_R_DEF{i}', pos=posicion(r), gk=i == 0)
                   for i in range(r.randint(0, 11))]
        seq = r.sample(list(propios), r.randint(2, min(6, len(propios))))
        if n % 17 == 0:
            seq.append(seq[0])
        perfil = None if n % 4 == 0 else rival.perfil_con_urgencia(
            rival.PERFILES[rival.ORDEN_PERFILES[n % 3]], r.randint(0, 3))
        j = dict(propios=propios, rivales=rivales, seq=seq, tipos={}, espacio={},
                 desmarques={}, marcas={}, recepcion={}, perfil=perfil,
                 automatismo=r.random() < .3, memoria=None)
        for i in range(len(seq)-1):
            if r.random() < .45:
                j['tipos'][i] = 'espacio'
                if r.random() < .4:
                    j['espacio'][i] = posicion(r)
            if r.random() < .8:
                j['recepcion'][i] = r.choice(['primera', 'orientado', 'espaldas'])
        for id_ in r.sample(list(propios), r.randint(0, 4)):
            j['desmarques'][id_] = dict(destino=posicion(r),
                tipo=r.choice(['ruptura', 'ruptura', 'apoyo']),
                timing=r.choice(['antes', 'durante', 'despues', 'reactivo']))
        for o in rivales[1:]:
            if r.random() < .3:
                j['marcas'][o['id']] = dict(tipo='personal', marca=r.choice(list(propios)))
        if perfil and n % 5:
            j['memoria'] = {}
            for _ in range(r.randint(0, 5)):
                rival.registrar(j['memoria'], pases.pases_de(j))
        yield j


def memoria_json(mem):
    return None if mem is None else {','.join(map(str, k)): v for k, v in mem.items()}


def casos_pases():
    for j in jugadas():
        esperado = pases.analizar_secuencia(j)
        yield [dict(j, memoria=memoria_json(j['memoria'])), esperado]


def casos_motor():
    # Reutilizar las entradas de pases por índice. Cada fase se prueba incluso
    # si en una partida la fase anterior habría cortado la secuencia.
    r = random.Random(SEMILLA + 1)
    banco = list(jugadas())
    for n in range(N):
        partes, evaluaciones = [], []
        for fase, indice in enumerate(r.sample(range(N), 3), 1):
            j = banco[indice]
            tramos = pases.pases_de(j)
            resultados, _ = pases.analizar_secuencia(j)
            aciertos = [n % 4 == 0 or r.randrange(100) < prob for prob, _, _ in resultados]
            for tramo, (prob, factores, _), ok in zip(tramos, resultados, aciertos):
                tramo.update(prob=prob, factores=factores, ok=ok)
            partes.append([indice, aciertos])
            evaluaciones.append(motor.evaluar_jugada(
                fase, tramos, tramos[0]['desde'], list(j['propios'].values()),
                [o['pos'] for o in j['rivales']]))
        dist = r.choice([199, 200, 424, 425, r.randint(0, 1000)])
        azar = r.random()
        final = motor.resolver_finalizacion(evaluaciones, dist, lambda: azar)
        yield [dict(partes=partes, dist=dist, azar=azar),
               [evaluaciones, list(map(motor.desglose, evaluaciones)), final,
                motor.puntuacion_secuencia(evaluaciones), motor.puntuacion_secuencia(evaluaciones, final)]]


def casos_rival():
    r = random.Random(SEMILLA + 2)
    for n in range(N):
        perfil = rival.ORDEN_PERFILES[n % 3]
        goles = r.randint(0, 4)
        p = rival.perfil_con_urgencia(rival.PERFILES[perfil], goles)
        posiciones = [posicion(r) for _ in range(r.randint(1, 10))]
        fijos = r.sample(range(len(posiciones)), r.randint(0, min(3, len(posiciones))))
        tramos = []
        desde = posicion(r)
        for _ in range(r.randint(0, 5)):
            hasta = posicion(r)
            pase = dict(desde=desde, hasta=hasta, tipo=r.choice(['pie', 'espacio']))
            if r.random() < .8:
                pase.update(ticks=r.randint(0, 95), control=r.choice([0, 6, 18, 24, 30]))
            tramos.append(pase)
            desde = hasta
        historia = {}
        repeticiones = r.randrange(6)
        for _ in range(repeticiones):
            rival.registrar(historia, tramos)
        k = rival.pase_clave(tramos)
        clave = rival.patron(tramos[k]) if k is not None else None
        entrada = [perfil, goles, posiciones, fijos, tramos, repeticiones]
        yield [entrada, [p, rival.reaccion(posiciones, tramos, p, fijos), k, clave,
                         rival.texto_patron(clave) if clave else None, memoria_json(historia),
                         rival.castigo_memoria(historia, tramos, p)]]


if __name__ == '__main__':
    guardar('pases', casos_pases())
    guardar('motor', casos_motor())
    guardar('rival', casos_rival())
