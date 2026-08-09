function kbOledCommon(block) {
  return {
    chipset: JSON.stringify(block.getFieldValue('chipset')),
    channel: block.getFieldValue('channel'),
    address: block.getFieldValue('address')
  };
}
function kbValue(block, name, fallback) {
  return Blockly.Python.valueToCode(block, name, Blockly.Python.ORDER_NONE) || fallback;
}

Blockly.Python['kb_chain_oled_clear'] = function(block) {
  Blockly.Python.definitions_['import_kb_chain_oled'] = 'import kb_chain_oled';
  const c=kbOledCommon(block);
  return `kb_chain_oled.clear(${c.chipset}, ${c.channel}, ${c.address})\n`;
};
Blockly.Python['kb_chain_oled_print'] = function(block) {
  Blockly.Python.definitions_['import_kb_chain_oled'] = 'import kb_chain_oled';
  const c=kbOledCommon(block);
  const col=kbValue(block,'column','1'), row=kbValue(block,'row','1'), val=kbValue(block,'value',"''");
  return `kb_chain_oled.print_text(${c.chipset}, ${c.channel}, ${c.address}, ${col}, ${row}, ${val})\n`;
};
Blockly.Python['kb_chain_oled_print_number'] = function(block) {
  Blockly.Python.definitions_['import_kb_chain_oled'] = 'import kb_chain_oled';
  const c=kbOledCommon(block);
  const col=kbValue(block,'column','1'), row=kbValue(block,'row','1'), val=kbValue(block,'value','0');
  const p=block.getFieldValue('precision');
  return `kb_chain_oled.print_number(${c.chipset}, ${c.channel}, ${c.address}, ${col}, ${row}, ${val}, ${p})\n`;
};
Blockly.Python['kb_chain_oled_print_big'] = function(block) {
  Blockly.Python.definitions_['import_kb_chain_oled'] = 'import kb_chain_oled';
  const c=kbOledCommon(block);
  const col=kbValue(block,'column','1'), row=kbValue(block,'row','1'), val=kbValue(block,'value',"''");
  return `kb_chain_oled.print_big(${c.chipset}, ${c.channel}, ${c.address}, ${col}, ${row}, ${val})\n`;
};
Blockly.Python['kb_chain_oled_print_big_number'] = function(block) {
  Blockly.Python.definitions_['import_kb_chain_oled'] = 'import kb_chain_oled';
  const c=kbOledCommon(block);
  const col=kbValue(block,'column','1'), row=kbValue(block,'row','1'), val=kbValue(block,'value','0');
  const p=block.getFieldValue('precision');
  return `kb_chain_oled.print_big_number(${c.chipset}, ${c.channel}, ${c.address}, ${col}, ${row}, ${val}, ${p})\n`;
};
