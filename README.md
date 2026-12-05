# midimalist

Midimalist is an interfacing layer for the Web MIDI API, encapsulated within a JavaScript class module. It is designed to be lightweight, simple, and minimalist, extending the Web MIDI API solely by providing syntactic simplifications for constructing MIDI messages.

- [midimalist](#midimalist)
  - [Installation](#installation)
  - [Usage](#usage)
    - [Devices class](#Devices-class)
    - [Note class](#Note-class)
    - [PC class](#Pc-class)
    - [Cc class](#Cc-class)
  - [License](#license)

## Installation

You can install this package via npm.

```bash
npm i midimalist
```

## Usage

### Devices class

Returns an object containing the available MIDI devices, divided into input and output subsets.

| Param | Type | Mandatory | Description |
| ----- | ---- | ----------- | --------- |
|  |  |  | No parameters are required |

```bash
let MIDI_DEVICES = new _Midimalist
  .Devices()
  .get(midiAccess).devices;

#output : querable collection of input and output MIDI devices
```

### Note class

Send a note message to the selected MIDI device.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| output | object | true | none | MIDI device from Devices class |
| play | bool | false | true | true = play note - false = note off |
| channel | integer | false | 1 | MIDI channel where to send note [1-16] |
| note | string | false | 'C4' | note to play |
| velocity | integer | false | 127 | note velocity [0-127] |
| delayon | integer | false | 0 | delay in the execution of the note |
| velocity | integer | false | 500 | delay in the note's release |

```bash
let notesendresult = new _Midimalist
    .Note(
        MIDI_DEVICES.outputs.find(device => device.name === 'JT MINI MIDI 1') 
        , true
        , 1
        , "C4"
        , 127
        , 0
        , 1000)
    .send();    

#output : Submission result message.
```

### Pc class

Validation of the "Partita IVA" (VAT code) including verification of the control number.

| Param | Type | Mandatory | Description |
| ----- | ---- | ----------- | --------- |
| partitIVA | string | true | "Partita IVA" (VAT code) |

```bash
const valita = require('valitalor');
console.log(valita.isPartitaIVA('<partitIVA>'));

#output : bool > true | false
```

### Cc class

Formal validation of the car license plate number.

| Param | Type | Mandatory | Description |
| ----- | ---- | ----------- | --------- |
| targa | string | true | Car license plate number |

```bash
const valita = require('valitalor');
console.log(valita.isTargaAuto('<targa>'));

#output : bool > true | false
```

## License

[MIT](https://opensource.org/blog/license/mit)
