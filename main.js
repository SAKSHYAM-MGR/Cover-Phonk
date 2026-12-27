setcpm(5)
$: note(`
  c5@1.5 bb4@0.5 a4@1 c5@1
  c5@1.5 bb4@0.5 a4@2

  a3@0.5 a3@0.5 c4@0.5 a3@0.5
  a3@1 a3@1
  a3@0.5 g3@0.5 a3@0.5 a3@0.5
  g3@0.5 a3@0.5 a3@1

  c5@1.5 bb4@0.5 a4@1 c5@1
  c5@1.5 bb4@0.5 a4@2

  a3@0.5 a3@0.5 c4@0.5 a3@0.5
  a3@1 a3@1
  a3@0.5 g3@0.5 a3@0.5 a3@0.5
  g3@0.5 a3@0.5 a3@1
`)
  .sound("sawtooth")
  .lpf(2200)
  .gain(0.65)
  ._pianoroll()

$: note(`
  [d3 f3 a3]@4
  [bb2 d3 f3 ab3]@4
  [f3 a3 c4]@4
  [e3 g3 b3]@2
  [c3 e3 g3]@2
  [d3 f3 a3]@4
  [bb2 d3 f3 ab3]@4
  [f3 a3 c4]@4
`)
  .sound("sawtooth")
  .lpf(650)
  .gain(0.3)
  ._pianoroll()

$: note(`
  d1 ~ d1 ~
  bb0 ~ bb0 ~
  f1 ~ f1 ~
  e1 ~ c1 ~
  d1 ~ d1 ~
  bb0 ~ bb0 ~
  f1 ~ f1 ~
`)
  .sound("sawtooth")
  .lpf(180)
  .distort(0.5)
  .gain(0.8)
  ._pianoroll()

$: s("bd ~ ~ bd ~ ~ bd ~")
  .bank("RolandTR808")
  .gain(0.9)
  ._pianoroll()

$: s("~ sd ~ ~ ~ sd ~ ~")
  .bank("RolandTR808")
  .gain(0.65)
  ._pianoroll()

$: s("hh*8")
  .bank("RolandTR808")
  .gain(0.3)
  .lpf(9000)
  ._pianoroll()
