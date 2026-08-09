const KB_OLED_COMMON = [
  {"type":"field_dropdown","name":"chipset","options":[["SSD1306","ssd1306"],["SH1106","sh1106"]]},
  {"type":"field_number","name":"channel","value":0,"min":0,"max":64,"precision":1},
  {"type":"field_dropdown","name":"address","options":[["0x3C","0x3C"],["0x3D","0x3D"]]}
];

Blockly.defineBlocksWithJsonArray([
  {
    "type":"kb_chain_oled_clear",
    "message0":"KB Chain OLED %1 channel %2 address %3 clear screen",
    "args0":KB_OLED_COMMON,
    "previousStatement":null,"nextStatement":null,"colour":"#00A090",
    "tooltip":"Clear KB Chain OLED 128x64 display"
  },
  {
    "type":"kb_chain_oled_print",
    "message0":"KB Chain OLED %1 channel %2 address %3 print at column %4 row %5 value %6",
    "args0":KB_OLED_COMMON.concat([
      {"type":"input_value","name":"column","check":"Number"},
      {"type":"input_value","name":"row","check":"Number"},
      {"type":"input_value","name":"value"}
    ]),
    "previousStatement":null,"nextStatement":null,"colour":"#00A090",
    "tooltip":"Print normal 6x8 text. Column 1-21, row 1-8."
  },
  {
    "type":"kb_chain_oled_print_number",
    "message0":"KB Chain OLED %1 channel %2 address %3 print number at column %4 row %5 decimals %6 value %7",
    "args0":KB_OLED_COMMON.concat([
      {"type":"input_value","name":"column","check":"Number"},
      {"type":"input_value","name":"row","check":"Number"},
      {"type":"field_number","name":"precision","value":2,"min":0,"max":4,"precision":1},
      {"type":"input_value","name":"value","check":"Number"}
    ]),
    "previousStatement":null,"nextStatement":null,"colour":"#00A090",
    "tooltip":"Print a number with selected decimal places."
  },
  {
    "type":"kb_chain_oled_print_big",
    "message0":"KB Chain OLED %1 channel %2 address %3 print BIG at column %4 row %5 value %6",
    "args0":KB_OLED_COMMON.concat([
      {"type":"input_value","name":"column","check":"Number"},
      {"type":"input_value","name":"row","check":"Number"},
      {"type":"input_value","name":"value"}
    ]),
    "previousStatement":null,"nextStatement":null,"colour":"#00A090",
    "tooltip":"Print 12x16 text."
  },
  {
    "type":"kb_chain_oled_print_big_number",
    "message0":"KB Chain OLED %1 channel %2 address %3 print BIG number at column %4 row %5 decimals %6 value %7",
    "args0":KB_OLED_COMMON.concat([
      {"type":"input_value","name":"column","check":"Number"},
      {"type":"input_value","name":"row","check":"Number"},
      {"type":"field_number","name":"precision","value":2,"min":0,"max":4,"precision":1},
      {"type":"input_value","name":"value","check":"Number"}
    ]),
    "previousStatement":null,"nextStatement":null,"colour":"#00A090",
    "tooltip":"Print a large number with selected decimal places."
  }
]);
