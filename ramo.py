#!/usr/bin/env python3
import shutil
import sys
import time

W = shutil.get_terminal_size().columns

R = '\033[91m'; G = '\033[92m'; Y = '\033[93m'
B = '\033[94m'; M = '\033[95m'; C = '\033[96m'; Wt = '\033[97m'
N = '\033[0m'; BOLD = '\033[1m'

def center(text):
    pad = max(0, (W - len(text)) // 2)
    return ' ' * pad + text

def build():
    lines = []

    # === ART FLOWERS (wider, more detailed) ===
    # Each flower block is 7 chars wide, 4 rows tall
    f1 = [
        f" {R}\u2571{R}{R}\u2661{R}{R}\u2572{R} ",
        f"{R}\u2571{R}   {R}\u2572{R}",
        f"{R}\u2574{R}     {R}\u2576{R}",
    ]
    f2 = [
        f" {Y}\u2571{Y}{Y}\u2606{Y}{Y}\u2572{Y} ",
        f"{Y}\u2571{Y}   {Y}\u2572{Y}",
        f"{Y}\u2574{Y}     {Y}\u2576{Y}",
    ]
    f3 = [
        f" {M}\u2571{M}{M}\u2665{M}{M}\u2572{M} ",
        f"{M}\u2571{M}   {M}\u2572{M}",
        f"{M}\u2574{M}     {M}\u2576{M}",
    ]
    f4 = [
        f" {C}\u2571{C}{C}\u2740{C}{C}\u2572{C} ",
        f"{C}\u2571{C}   {C}\u2572{C}",
        f"{C}\u2574{C}     {C}\u2576{C}",
    ]
    f5 = [
        f" {B}\u2571{B}{B}\u2605{B}{B}\u2572{B} ",
        f"{B}\u2571{B}   {B}\u2572{B}",
        f"{B}\u2574{B}     {B}\u2576{B}",
    ]
    # stem + leaf
    stems = [f"   {G}\u2571{G}{G}\u2572{G}   ", f"  {G}\u2571{G}{G} {G}\u2572{G}  "]

    gap = 8

    # Row 1: petals
    r1_p = [f1[0], f2[0], f3[0], f4[0], f5[0]]
    r2_p = [f1[1], f2[1], f3[1], f4[1], f5[1]]
    r3_p = [f1[2], f2[2], f3[2], f4[2], f5[2]]

    def join_row(parts):
        return center((" " * gap).join(parts))

    lines.append(join_row(r1_p))
    lines.append(join_row(r2_p))
    lines.append(join_row(r3_p))

    # stems
    lines.append(join_row(stems * 3))  # 6 stems, we have 5 flowers - use 3 pairs
    # leaves
    lines.append(f"{center(' ' * ((7+gap)*2) + f'{G}\u2572{G}{G}\u2571{G}')}")

    # wrapping paper cone
    wrap_lines = [
        f"    {R}\u2572{R}         {R}\u2571{R}    ",
        f"     {R}\u2572{R}  {Wt}\u2666{Wt}  {R}\u2571{R}     ",
        f"      {R}\u2572{R}     {R}\u2571{R}      ",
        f"       {R}\u2572{R}   {R}\u2571{R}       ",
        f"        {R}\u2572{R} {R}\u2571{R}        ",
        f"         {R}\u2572{R}\u2571{R}         ",
    ]
    for w in wrap_lines:
        lines.append(center(w))

    lines.append("")
    lines.append(center(f"{Y}{BOLD}\u273F  FELIZ DIA MISS  \u273F{N}"))
    lines.append(center(f"{M}{BOLD}\u2014 Con carino y admiracion \u2014{N}"))
    lines.append("")

    # Message
    msg = [
        f"{BOLD}Querida Miss,{N}",
        "",
        "Lo poco que te conozco ha bastado para descubrir",
        "que hay personas cuya presencia deja una huella silenciosa.",
        "Hay voces que ensenan, y otras que tambien inspiran;",
        "la tuya parece hacer ambas cosas.",
        "",
        "Que la vida te devuelva, en calma y en alegria,",
        "todo lo bueno que siembras en quienes tienen",
        "la fortuna de cruzarse en tu camino.",
        "Que nunca te falten los suenos, la luz",
        "ni esa forma tan tuya de hacer mas amable el mundo.",
        "",
        f"{Y}Feliz dia. {R}\u2764{N}",
    ]
    for m in msg:
        lines.append(center(m))

    return '\n'.join(lines)

def main():
    output = build()
    if "--no-anim" in sys.argv:
        print("\033[2J\033[H", end="")
        print(output)
        return

    for _ in range(3):
        for step in range(6):
            print("\033[2J\033[H", end="")
            print(output)
            time.sleep(0.2)

    print("\033[2J\033[H", end="")
    print(output)

if __name__ == '__main__':
    main()
