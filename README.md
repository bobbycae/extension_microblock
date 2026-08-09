# KB Chain OLED extension for microBlock IDE

Port of the Gravitech KidBright IDE **KB Chain OLED** plugin for **KidBright32** using microBlock IDE / MicroPython.

## Supported
- OLED 128x64 over I2C
- SSD1306 and SH1106
- I2C address 0x3C / 0x3D
- Clear screen
- Print normal text (original 6x8 font)
- Print number with 0-4 decimals
- Print BIG text (original 12x16 font)
- Print BIG number with 0-4 decimals
- Original column/row coordinate convention

## Wiring on KidBright32 V1.6
- GND -> GND
- SDA1 -> SDA
- SCL1 -> SCL/SCK
- 3V3 -> VCC

The MicroPython driver follows the microBlock KidBright32 I2C convention: I2C(1), SDA GPIO4, SCL GPIO5.

## Channel field
The original KidBright IDE allowed device channels 0-64 because its I2C driver could register up to 64 device instances. In this extension the channel is retained as an instance key for project compatibility; it does not change the physical I2C bus. Channel 0 is the normal/default choice.

## Install
Package/import this folder as a microBlock IDE extension. The root must contain `extension.js`, `blocks/`, `modules/`, and `static/`.

## Test program
1. Add `KB Chain OLED ... clear screen`.
2. Add normal print at column 1 row 1: `Hello`.
3. Add BIG print at column 1 row 3: `123`.
4. Select SSD1306 or SH1106 to match the module; use 0x3C unless your module is configured as 0x3D.
