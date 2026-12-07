# midimalist

Midimalist is an interfacing layer for the Web MIDI API, encapsulated within a JavaScript class module developed to operate within a simple HTML page. It is designed to be lightweight, simple, and minimalist, extending the Web MIDI API solely by providing syntactic simplifications for constructing and send MIDI messages.

- [midimalist](#midimalist)
  - [Installation](#installation)
  - [Declaration](#Declaration)
  - [UNPKG](#UNPKG)  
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

## Declaration

You can reference the installedscript within the HEAD section of the HTML page.

```bash
<script src="../dist/midimalist.js"></script>
```

## UNPKG

Alternatively, if you do not want to use npm to install the package, you can reference it directly using UNPKG.

```bash
<script src="https://unpkg.com/midimalist@1.0.1/dist/midimalist.js"></script>
```

## Usage

### Devices class

Returns an object containing the available MIDI devices, divided into input and output subsets.

| Param | Type | Mandatory | Description |
| ----- | ---- | ----------- | --------- |
|  |  |  | No parameters are required |

```bash
<script type="text/javascript">
    // Instantiate and use the class
    const _Midimalist = midimalist.Midimalist;
    
    let MIDI_DEVICES;

    const _Devices = new _Midimalist.Devices;
    _Devices.init().then(success => {
    if (success) {
        MIDI_DEVICES = _Devices;
    }
    });             
</script>

#output : queryable collection of input and output MIDI devices
```

### Note class

Send a note message to the selected MIDI device.
The function always includes the release of the note, which defaults to 500 milliseconds but can be customized using the `delayoff` parameter. Although not strictly necessary, the call can also be used to release a note by passing `false` for the `play` parameter. With the exception of the `output` parameter, all other parameters are optional. Calling the function with only the `output` parameter specified will play the note 'C4' using the default settings.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| output | object | true | none | MIDI device from Devices class |
| play | bool | false | true | true = play note - false = note off |
| channel | integer | false | 1 | MIDI channel where to send note [1-16] |
| note | string | false | 'C4' | note to play |
| velocity | integer | false | 127 | note velocity [0-127] |
| delayon | integer | false | 0 | delay in the execution of the note |
| delayoff | integer | false | 500 | delay in the note's release |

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

Send a program change message to the selected MIDI device.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| output | object | true | none | MIDI device from Devices class |
| channel | integer | false | 1 | MIDI channel where to send note [1-16] |
| program | integer | false | 1 | program to switch to |

```bash
let pcsendresult = new _Midimalist
    .Pc(
        MIDI_DEVICES.outputs.find(d => d.name.includes("FM"))
        , 1
        , 7)
    .send();     

#output : Submission result message.
```

### Cc class

Send a control change message to the selected MIDI device.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| output | object | true | none | MIDI device from Devices class |
| channel | integer | false | 1 | MIDI channel where to send note [1-16] |
| cc | integer | false | 0 | control to change |
| value | integer | false | 0 | value to assign the control |

```bash
let ccsendresult = new _Midimalist
    .Cc(
        MIDI_DEVICES.outputs.find(d => d.name.includes("4000"))
        , 1
        , 74
        , 1)
    .send();  

#output : Submission result message.
```

## License

[MIT](https://opensource.org/blog/license/mit)
