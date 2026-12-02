#!/bin/sh
# Cuts the 4 part takes (ElevenLabs website, Sara, 2026-12-02) into one wav per line at the pauses.
# part3's v07 ("A tebi stigne samo: novi termin.") is two chunks (pause at the colon).
cd "$(dirname "$0")"
cut() { ffmpeg -v error -y -ss "$2" -to "$3" -i "raw/$1.mp3" -ar 48000 "$4.wav"; echo "$4  $1  $2–$3"; }
#   part   from   to     line
cut part1  0.00   2.40   v02
cut part1  2.50   3.75   v03
cut part2  0.00   2.93   v04
cut part2  3.03   4.90   v05
cut part2  4.98   6.59   v05b
cut part2  6.64   8.03   v05c
cut part3  0.00   3.45   v06c
cut part3  3.58   6.20   v07
cut part3  6.34   8.53   v07b
cut part3  8.69  10.30   v07c
cut part4  0.00   1.90   v08
