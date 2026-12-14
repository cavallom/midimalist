
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](#)  [![npm](https://img.shields.io/npm/v/midimalist.svg)](https://www.npmjs.com/package/midimalist)  [![unpkg](https://img.shields.io/badge/unpkg-link-blue)](https://unpkg.com/midimalist@latest)  [![jsDelivr CDN](https://data.jsdelivr.com/v1/package/gh/cavallom/midimalist/badge?style=rounded)](https://cdn.jsdelivr.net/gh/cavallom/midimalist/index.js)  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)   

# midimalist

**Midimalist** is an interfacing layer for the **Web MIDI API**, encapsulated within a JavaScript class module developed to operate within a HTML page. It is designed to be lightweight, simple, and minimalist, extending the Web MIDI API solely by providing syntactic simplifications for constructing, send and receive MIDI messages.

- [midimalist](#midimalist)
  - [Point the script](#Point-the-script)  
  - [Usage](#usage)
    - [Devices class](#Devices-class)
    - [Note class](#Note-class)
    - [PC class](#Pc-class)
    - [Cc class](#Cc-class)
    - [Input events](#Input-events)
    - [Routing](#Routing)
    - [Utilities](#Utilities)            
  - [Debug](#Debug)
  - [License](#License)
  - [Showcase](#Showcase)
    - [r-Evolution](#r-Evolution) 
    - [WMCC](#WMCC)

## Point the script

Without using **npm**, you can leverage **UNPKG** or **jsDelivr** to point directly to the package's script by specifying the latest version or a previous one. If you prefer, you can still install the npm package locally in the usual way and point to it.

```bash
<script src="https://unpkg.com/midimalist@latest"></script>
```
or

```bash
<script src="https://cdn.jsdelivr.net/gh/cavallom/midimalist/index.js"></script>
```

## Usage

### Devices class

Returns an object containing the available MIDI devices, divided into input and output subsets.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
|  |  |  |  | No parameters are required |

```bash
<script type="text/javascript">
    // Instantiate and use the class
    const _Midimalist = Midimalist;
    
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

### Input events

**Midimalist** allows you to monitor MIDI messages received via input ports. Incoming messages are stored in a class variable, and each received message triggers an event that can be intercepted by adding a specific event listener, as shown in the example code. The event returns an array of three objects: the input device, the MIDI message type (**Note On**, **Note Off**, **Control Change**, **Program Change**), and the message itself. By handling this event, you can implement custom program and flow logic.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
|  |  |  |  | No parameters are required |

```bash
// Instantiate and use the class
const _Midimalist = Midimalist;
let _inputmsg = _Midimalist.inputmsg.msg;

//listener Midimalist.inputmsg.msg
document.addEventListener('newInputMsg', (e) => {
    console.log(e.detail);
    _inputmsg = e.detail.newMsg;

    //your logic here

});
#output : Midimalist.inputmsg.msg.
```

### Routing

The routing function allows an exact copy of a message received on an input port to be redirected to one or more output devices.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| outputs | object | true | none | MIDI devices from Devices class |
| msgdata | object | true | none | MIDI message from newInputMsg event|

```bash
//listener Midimalist.inputmsg.msg
document.addEventListener('newInputMsg', (e) => {
    console.log(e.detail);
    _inputmsg = e.detail.newMsg;

    const _Routing = new _Midimalist
        .Routing(
            //[MIDI_DEVICES.outputs[7], MIDI_DEVICES.outputs[8], MIDI_DEVICES.outputs[9]]
            [MIDI_DEVICES.outputs[8]]
            , _inputmsg[2])
        .send();
}); 

#output : Submission result message.
```

## Utilities

The package includes under the class **Midimalist.Utilities** numerous utility functions for converting MIDI parameter values ​​to be passed along with messages:
1. **NIntToNote(intnote)** | MIDI note integer to note name
1. **NIntToHex(intnote)** | MIDI note integer to note hex
1. **NNoteToInt(notename)** | MIDI note name to note integer
1. **NNoteToHex(notename)** | MIDI note name to note hex
1. **NHexToNote(notehex)** | MIDI note hex to note name
1. **NHexToInt(notehex)** | MIDI note kex to note integer
1. **VIntToHex(valint)** | MIDI value integer to value hex
1. **VHexToInt(valhex)** | MIDI value hex to value integer
1. **ChNoteOnIntToHex(ch)** | MIDI channel note on integer to hex
1. **ChNoteOffIntToHex(ch)** | MIDI channel note off integer to hex
1. **ChCcIntToHex(ch)** | MIDI channel control change integer to hex
1. **ChPcIntToHex(ch)** | MIDI channel program change integer to hex

```bash
// Instantiate and use the class
const _Midimalist = Midimalist;

//utilities test
let mu = new _Midimalist.Utilities();
let test = mu.NNoteToHex("G4");
console.log(test);

#output : conversion result or null if the value to be converted was not found in the set.
```

## Debug

The console output is customizable and can be enabled or disabled when the class is instantiated.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| msg | string | true | none | message text |

```bash
// Instantiate and use the class
const _Midimalist = Midimalist;
_Midimalist.debug = true; //false

let nu = new _Midimalist.Utilities();
let hex = nu.NNoteToHex("G4");
new _Midimalist().ConsoleDebug(hex);

#output : message to console.
```

## License

[MIT](https://opensource.org/blog/license/mit)

## Showcase

Online projects using Midimalist.

### r-Evolution

![r-Evolution](https://buddha.rocks/img/evolutive.jpg)

**r-Evolution** is an experimental, beta-version tool for generating evolving sound streams.
It serves as an instrument that helps define the scope and methods for creating "**evolutive music**"—a contemporary development of generative music.
Evolutive music is characterized by its connection to specific events and states; for this reason, it cannot be defined as generative, as it is not self-generating.

Specifically, during execution, r-Evolution uses values ​​received in response to calls to **REST web services**.
These values ​​determine the extraction key for sequences of sounds, which are then sent to the selected MIDI output.
MIDI output can be consumed by a physical musical instrument or, within a DAW, combined with virtual instruments.

[r-Evolution](https://evolutive.buddha.rocks/)

### WMCC

![WMCC](https://buddha.rocks/img/wmcc.jpg)

**WMCC** is a versatile MIDI controller that can interface with any device accepting CC commands. It is suitable for use in any setting or situation.
It features **128 knobs** (CC values ​​from 0 to 127) distributed across 8 selectable MIDI channels, which can be configured for read-only operation.
It includes editable descriptive labels and retains your selection state upon reopening. An essential tool for anyone involved in making music.

[WMCC](https://buddha.rocks/tools/wmcc)
