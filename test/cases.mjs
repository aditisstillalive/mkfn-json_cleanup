// Hand-written fixtures: [name, stdin, exact expected stdout].
export const cases = [
  ['empty array', '[]', '[]'],
  ['empty array with whitespace', ' \n[ ]\n', '[]'],
  ['single record', '[{"id":7,"name":"x"}]', '[{"id":7,"name":"x"}]'],
  [
    'first duplicate wins, later different data dropped',
    '[{"id":2,"v":"first"},{"id":1,"v":"a"},{"id":2,"v":"second","extra":true}]',
    '[{"id":1,"v":"a"},{"id":2,"v":"first"}]',
  ],
  [
    'negative ids sort numerically',
    '[{"id":3},{"id":-10},{"id":-2},{"id":0},{"id":-100}]',
    '[{"id":-100},{"id":-10},{"id":-2},{"id":0},{"id":3}]',
  ],
  [
    'not string order (9 < 10 < 100)',
    '[{"id":100},{"id":10},{"id":9},{"id":1}]',
    '[{"id":1},{"id":9},{"id":10},{"id":100}]',
  ],
  [
    'extreme safe integers',
    '[{"id":9007199254740991},{"id":-9007199254740991},{"id":0},{"id":9007199254740990},{"id":-9007199254740990}]',
    '[{"id":-9007199254740991},{"id":-9007199254740990},{"id":0},{"id":9007199254740990},{"id":9007199254740991}]',
  ],
  [
    'duplicate of extreme id keeps first',
    '[{"id":-9007199254740991,"k":1},{"id":9007199254740991,"k":2},{"id":-9007199254740991,"k":3}]',
    '[{"id":-9007199254740991,"k":1},{"id":9007199254740991,"k":2}]',
  ],
  [
    'nested fields and key order preserved',
    '[{"z":1,"id":5,"a":{"deep":[1,{"x":null}],"t":false}},{"id":4,"list":[],"obj":{}}]',
    '[{"id":4,"list":[],"obj":{}},{"z":1,"id":5,"a":{"deep":[1,{"x":null}],"t":false}}]',
  ],
  [
    'unicode and escapes',
    '[{"id":2,"s":"caf\\u00e9 \\ud83d\\ude00 \\"q\\" \\\\ \\n\\t"},{"id":1,"s":"日本語 😀"}]',
    '[{"id":1,"s":"日本語 😀"},{"id":2,"s":"café 😀 \\"q\\" \\\\ \\n\\t"}]',
  ],
  [
    'all duplicates collapse to the first',
    '[{"id":1,"n":1},{"id":1,"n":2},{"id":1,"n":3}]',
    '[{"id":1,"n":1}]',
  ],
];
