class Midimalist {
    static debug = false;
    ConsoleDebug = (msg) => { if (Midimalist.debug) { console.log(msg); } }
    static inputmsg = {
        _msg: null, // Private variable (conventionally prefixed with _)
    
        // Getter: Returns the current msg
        get msg() {
            return this._msg;
        },
    
        // Setter: Updates the score and triggers a change event
        set msg(newMsg) {
            if (newMsg !== this._msg) { // Only trigger if value changed
            const oldMsg = this._msg;
            this._msg = newMsg;
            // Fire a custom event or callback
            this.onChange(newMsg, oldMsg);
            }
        },       
        // Callback to handle changes
        onChange(newMsg, oldMsg) {
            new Midimalist().ConsoleDebug(`inputmsg changed from ${oldMsg} to ${newMsg}`);
            // Example: Dispatch a DOM event (if using in a browser)
            const event = new CustomEvent('newInputMsg', { 
                detail: { newMsg, oldMsg } 
            });
            document.dispatchEvent(event);
        }
    };    
    static values = 
        [
            { index: 0, value: 0, hexvalue: 0x00 }
            , { index: 1, value: 1, hexvalue: 0x01 }
            , { index: 2, value: 2, hexvalue: 0x02 }
            , { index: 3, value: 3, hexvalue: 0x03 }
            , { index: 4, value: 4, hexvalue: 0x04 }
            , { index: 5, value: 5, hexvalue: 0x05 }
            , { index: 6, value: 6, hexvalue: 0x06 }
            , { index: 7, value: 7, hexvalue: 0x07 }
            , { index: 8, value: 8, hexvalue: 0x08 }
            , { index: 9, value: 9, hexvalue: 0x09 }
            , { index: 10, value: 10, hexvalue: 0x0A }
            , { index: 11, value: 11, hexvalue: 0x0B }
            , { index: 12, value: 12, hexvalue: 0x0C }
            , { index: 13, value: 13, hexvalue: 0x0D }
            , { index: 14, value: 14, hexvalue: 0x0E }
            , { index: 15, value: 15, hexvalue: 0x0F }
            , { index: 16, value: 16, hexvalue: 0x10 }
            , { index: 17, value: 17, hexvalue: 0x11 }
            , { index: 18, value: 18, hexvalue: 0x12 }
            , { index: 19, value: 19, hexvalue: 0x13 }
            , { index: 20, value: 20, hexvalue: 0x14 }
            , { index: 21, value: 21, hexvalue: 0x15 }
            , { index: 22, value: 22, hexvalue: 0x16 }
            , { index: 23, value: 23, hexvalue: 0x17 }
            , { index: 24, value: 24, hexvalue: 0x18 }
            , { index: 25, value: 25, hexvalue: 0x19 }
            , { index: 26, value: 26, hexvalue: 0x1A }
            , { index: 27, value: 27, hexvalue: 0x1B }
            , { index: 28, value: 28, hexvalue: 0x1C }
            , { index: 29, value: 29, hexvalue: 0x1D }
            , { index: 30, value: 30, hexvalue: 0x1E }
            , { index: 31, value: 31, hexvalue: 0x1F }
            , { index: 32, value: 32, hexvalue: 0x20 }
            , { index: 33, value: 33, hexvalue: 0x21 }
            , { index: 34, value: 34, hexvalue: 0x22 }
            , { index: 35, value: 35, hexvalue: 0x23 }
            , { index: 36, value: 36, hexvalue: 0x24 }
            , { index: 37, value: 37, hexvalue: 0x25 }
            , { index: 38, value: 38, hexvalue: 0x26 }
            , { index: 39, value: 39, hexvalue: 0x27 }
            , { index: 40, value: 40, hexvalue: 0x28 }
            , { index: 41, value: 41, hexvalue: 0x29 }
            , { index: 42, value: 42, hexvalue: 0x2A }
            , { index: 43, value: 43, hexvalue: 0x2B }
            , { index: 44, value: 44, hexvalue: 0x2C }
            , { index: 45, value: 45, hexvalue: 0x2D }
            , { index: 46, value: 46, hexvalue: 0x2E }
            , { index: 47, value: 47, hexvalue: 0x2F }
            , { index: 48, value: 48, hexvalue: 0x30 }
            , { index: 49, value: 49, hexvalue: 0x31 }
            , { index: 50, value: 50, hexvalue: 0x32 }
            , { index: 51, value: 51, hexvalue: 0x33 }
            , { index: 52, value: 52, hexvalue: 0x34 }
            , { index: 53, value: 53, hexvalue: 0x35 }
            , { index: 54, value: 54, hexvalue: 0x36 }
            , { index: 55, value: 55, hexvalue: 0x37 }
            , { index: 56, value: 56, hexvalue: 0x38 }
            , { index: 57, value: 57, hexvalue: 0x39 }
            , { index: 58, value: 58, hexvalue: 0x3A }
            , { index: 59, value: 59, hexvalue: 0x3B }
            , { index: 60, value: 60, hexvalue: 0x3C }
            , { index: 61, value: 61, hexvalue: 0x3D }
            , { index: 62, value: 62, hexvalue: 0x3E }
            , { index: 63, value: 63, hexvalue: 0x3F }
            , { index: 64, value: 64, hexvalue: 0x40 }
            , { index: 65, value: 65, hexvalue: 0x41 }
            , { index: 66, value: 66, hexvalue: 0x42 }
            , { index: 67, value: 67, hexvalue: 0x43 }
            , { index: 68, value: 68, hexvalue: 0x44 }
            , { index: 69, value: 69, hexvalue: 0x45 }
            , { index: 70, value: 70, hexvalue: 0x46 }
            , { index: 71, value: 71, hexvalue: 0x47 }
            , { index: 72, value: 72, hexvalue: 0x48 }
            , { index: 73, value: 73, hexvalue: 0x49 }
            , { index: 74, value: 74, hexvalue: 0x4A }
            , { index: 75, value: 75, hexvalue: 0x4B }
            , { index: 76, value: 76, hexvalue: 0x4C }
            , { index: 77, value: 77, hexvalue: 0x4D }
            , { index: 78, value: 78, hexvalue: 0x4E }
            , { index: 79, value: 79, hexvalue: 0x4F }
            , { index: 80, value: 80, hexvalue: 0x50 }
            , { index: 81, value: 81, hexvalue: 0x51 }
            , { index: 82, value: 82, hexvalue: 0x52 }
            , { index: 83, value: 83, hexvalue: 0x53 }
            , { index: 84, value: 84, hexvalue: 0x54 }
            , { index: 85, value: 85, hexvalue: 0x55 }
            , { index: 86, value: 86, hexvalue: 0x56 }
            , { index: 87, value: 87, hexvalue: 0x57 }
            , { index: 88, value: 88, hexvalue: 0x58 }
            , { index: 89, value: 89, hexvalue: 0x59 }
            , { index: 90, value: 90, hexvalue: 0x5A }
            , { index: 91, value: 91, hexvalue: 0x5B }
            , { index: 92, value: 92, hexvalue: 0x5C }
            , { index: 93, value: 93, hexvalue: 0x5D }
            , { index: 94, value: 94, hexvalue: 0x5E }
            , { index: 95, value: 95, hexvalue: 0x5F }
            , { index: 96, value: 96, hexvalue: 0x60 }
            , { index: 97, value: 97, hexvalue: 0x61 }
            , { index: 98, value: 98, hexvalue: 0x62 }
            , { index: 99, value: 99, hexvalue: 0x63 }
            , { index: 100, value: 100, hexvalue: 0x64 }
            , { index: 101, value: 101, hexvalue: 0x65 }
            , { index: 102, value: 102, hexvalue: 0x66 }
            , { index: 103, value: 103, hexvalue: 0x67 }
            , { index: 104, value: 104, hexvalue: 0x68 }
            , { index: 105, value: 105, hexvalue: 0x69 }
            , { index: 106, value: 106, hexvalue: 0x6A }
            , { index: 107, value: 107, hexvalue: 0x6B }
            , { index: 108, value: 108, hexvalue: 0x6C }
            , { index: 109, value: 109, hexvalue: 0x6D }
            , { index: 110, value: 110, hexvalue: 0x6E }
            , { index: 111, value: 111, hexvalue: 0x6F }
            , { index: 112, value: 112, hexvalue: 0x70 }
            , { index: 113, value: 113, hexvalue: 0x71 }
            , { index: 114, value: 114, hexvalue: 0x72 }
            , { index: 115, value: 115, hexvalue: 0x73 }
            , { index: 116, value: 116, hexvalue: 0x74 }
            , { index: 117, value: 117, hexvalue: 0x75 }
            , { index: 118, value: 118, hexvalue: 0x76 }
            , { index: 119, value: 119, hexvalue: 0x77 }
            , { index: 120, value: 120, hexvalue: 0x78 }
            , { index: 121, value: 121, hexvalue: 0x79 }
            , { index: 122, value: 122, hexvalue: 0x7A }
            , { index: 123, value: 123, hexvalue: 0x7B }
            , { index: 124, value: 124, hexvalue: 0x7C }
            , { index: 125, value: 125, hexvalue: 0x7D }
            , { index: 126, value: 126, hexvalue: 0x7E }
            , { index: 127, value: 127, hexvalue: 0x7F }
        ];                   
    static chonoffccpc = 
        [
            { index: 0, channel: 1, hexon: 0x90, hexoff: 0x80, hexcc: 0xB0, hexpc: 0xC0 }
            , { index: 1, channel: 2, hexon: 0x91, hexoff: 0x81, hexcc: 0xB1, hexpc: 0xC1 }
            , { index: 2, channel: 3, hexon: 0x92, hexoff: 0x82, hexcc: 0xB2, hexpc: 0xC2 }
            , { index: 3, channel: 4, hexon: 0x93, hexoff: 0x83, hexcc: 0xB3, hexpc: 0xC3 }
            , { index: 4, channel: 5, hexon: 0x94, hexoff: 0x84, hexcc: 0xB4, hexpc: 0xC4 }
            , { index: 5, channel: 6, hexon: 0x95, hexoff: 0x85, hexcc: 0xB5, hexpc: 0xC5 }
            , { index: 6, channel: 7, hexon: 0x96, hexoff: 0x86, hexcc: 0xB6, hexpc: 0xC6 }
            , { index: 7, channel: 8, hexon: 0x97, hexoff: 0x87, hexcc: 0xB7, hexpc: 0xC7 }
            , { index: 8, channel: 9, hexon: 0x98, hexoff: 0x88, hexcc: 0xB8, hexpc: 0xC8 }
            , { index: 9, channel: 10, hexon: 0x99, hexoff: 0x89, hexcc: 0xB9, hexpc: 0xC9 }
            , { index: 10, channel: 11, hexon: 0x9A, hexoff: 0x8A, hexcc: 0xBA, hexpc: 0xCA }
            , { index: 11, channel: 12, hexon: 0x9B, hexoff: 0x8B, hexcc: 0xBB, hexpc: 0xCC }
            , { index: 12, channel: 13, hexon: 0x9C, hexoff: 0x8C, hexcc: 0xBC, hexpc: 0xCC }
            , { index: 13, channel: 14, hexon: 0x9D, hexoff: 0x8D, hexcc: 0xBD, hexpc: 0xCD }
            , { index: 14, channel: 15, hexon: 0x9E, hexoff: 0x8E, hexcc: 0xBE, hexpc: 0xCE }
            , { index: 15, channel: 16, hexon: 0x9F, hexoff: 0x8F, hexcc: 0xBF, hexpc: 0xCF }
        ];
    static notes =
        [
            { index: 0, note: 'C-1', hexnote: 0x00 }
            , { index: 1, note: 'C#-1', hexnote: 0x01 }
            , { index: 2, note: 'D-1', hexnote: 0x02 }
            , { index: 3, note: 'D#-1', hexnote: 0x03 }
            , { index: 17, note: 'F0', hexnote: 0x11 }
            , { index: 18, note: 'F#0', hexnote: 0x12 }
            , { index: 19, note: 'G0', hexnote: 0x13 }
            , { index: 20, note: 'G#0', hexnote: 0x14 }
            , { index: 21, note: 'A0', hexnote: 0x15 }
            , { index: 22, note: 'A#0', hexnote: 0x16 }
            , { index: 4, note: 'E-1', hexnote: 0x04 }
            , { index: 5, note: 'F-1', hexnote: 0x05 }
            , { index: 6, note: 'F#-1', hexnote: 0x06 }
            , { index: 7, note: 'G-1', hexnote: 0x07 }
            , { index: 8, note: 'G#-1', hexnote: 0x08 }
            , { index: 9, note: 'A-1', hexnote: 0x09 }
            , { index: 10, note: 'A#-1', hexnote: 0x0A }
            , { index: 11, note: 'B-1', hexnote: 0x0B }
            , { index: 12, note: 'C0', hexnote: 0x0C }
            , { index: 13, note: 'C#0', hexnote: 0x0D }
            , { index: 14, note: 'D0', hexnote: 0x0E }
            , { index: 1, note: 'D#0', hexnote: 0x0F }
            , { index: 16, note: 'E0', hexnote: 0x10 }
            , { index: 17, note: 'F0', hexnote: 0x11 }
            , { index: 18, note: 'F#0', hexnote: 0x12 }
            , { index: 19, note: 'G0', hexnote: 0x13 }
            , { index: 20, note: 'G#0', hexnote: 0x14 }
            , { index: 21, note: 'A0', hexnote: 0x15 }
            , { index: 22, note: 'A#0', hexnote: 0x16 }
            , { index: 23, note: 'B0', hexnote: 0x17 }
            , { index: 24, note: 'C1', hexnote: 0x18 }
            , { index: 25, note: 'C#1', hexnote: 0x19 }
            , { index: 26, note: 'D1', hexnote: 0x1A }
            , { index: 27, note: 'D#1', hexnote: 0x1B }
            , { index: 28, note: 'E1', hexnote: 0x1C }
            , { index: 29, note: 'F1', hexnote: 0x1D }
            , { index: 30, note: 'F#1', hexnote: 0x1E }
            , { index: 31, note: 'G1', hexnote: 0x1F }
            , { index: 32, note: 'G#1', hexnote: 0x20 }
            , { index: 33, note: 'A1', hexnote: 0x21 }
            , { index: 34, note: 'A#1', hexnote: 0x22 }
            , { index: 35, note: 'B1', hexnote: 0x23 }
            , { index: 36, note: 'C2', hexnote: 0x24 }
            , { index: 37, note: 'C#2', hexnote: 0x25 }
            , { index: 38, note: 'D2', hexnote: 0x26 }
            , { index: 39, note: 'D#2', hexnote: 0x27 }
            , { index: 40, note: 'E2', hexnote: 0x28 }
            , { index: 41, note: 'F2', hexnote: 0x29 }
            , { index: 42, note: 'F#2', hexnote: 0x2A }
            , { index: 43, note: 'G2', hexnote: 0x2B }
            , { index: 44, note: 'G#2', hexnote: 0x2C }
            , { index: 45, note: 'A2', hexnote: 0x2D }
            , { index: 46, note: 'A#2', hexnote: 0x2E }
            , { index: 47, note: 'B2', hexnote: 0x2F }
            , { index: 48, note: 'C3', hexnote: 0x30 }
            , { index: 49, note: 'C#3', hexnote: 0x31 }
            , { index: 50, note: 'D3', hexnote: 0x32 }
            , { index: 51, note: 'D#3', hexnote: 0x33 }
            , { index: 52, note: 'E3', hexnote: 0x34 }
            , { index: 53, note: 'F3', hexnote: 0x35 }
            , { index: 54, note: 'F#3', hexnote: 0x36 }
            , { index: 55, note: 'G3', hexnote: 0x37 }
            , { index: 56, note: 'G#3', hexnote: 0x38 }
            , { index: 57, note: 'A3', hexnote: 0x39 }
            , { index: 58, note: 'A#3', hexnote: 0x3A }
            , { index: 59, note: 'B3', hexnote: 0x3B }
            , { index: 60, note: 'C4', hexnote: 0x3C }
            , { index: 61, note: 'C#4', hexnote: 0x3D }
            , { index: 62, note: 'D4', hexnote: 0x3E }
            , { index: 63, note: 'D#4', hexnote: 0x3F }
            , { index: 64, note: 'E4', hexnote: 0x40 }
            , { index: 65, note: 'F4', hexnote: 0x41 }
            , { index: 66, note: 'F#4', hexnote: 0x42 }
            , { index: 67, note: 'G4', hexnote: 0x43 }
            , { index: 68, note: 'G#4', hexnote: 0x44 }
            , { index: 69, note: 'A4', hexnote: 0x45 }
            , { index: 70, note: 'A#4', hexnote: 0x46 }
            , { index: 71, note: 'B4', hexnote: 0x47 }
            , { index: 72, note: 'C5', hexnote: 0x48 }
            , { index: 73, note: 'C#5', hexnote: 0x49 }
            , { index: 74, note: 'D5', hexnote: 0x4A }
            , { index: 75, note: 'D#5', hexnote: 0x4B }
            , { index: 76, note: 'E5', hexnote: 0x4C }
            , { index: 77, note: 'F5', hexnote: 0x4D }
            , { index: 78, note: 'F#5', hexnote: 0x4E }
            , { index: 79, note: 'G5', hexnote: 0x4F }
            , { index: 80, note: 'G#5', hexnote: 0x50 }
            , { index: 81, note: 'A5', hexnote: 0x51 }
            , { index: 82, note: 'A#5', hexnote: 0x52 }
            , { index: 83, note: 'B5', hexnote: 0x53 }
            , { index: 84, note: 'C6', hexnote: 0x54 }
            , { index: 85, note: 'C#6', hexnote: 0x55 }
            , { index: 86, note: 'D6', hexnote: 0x56 }
            , { index: 87, note: 'D#6', hexnote: 0x57 }
            , { index: 88, note: 'E6', hexnote: 0x58 }
            , { index: 89, note: 'F6', hexnote: 0x59 }
            , { index: 90, note: 'F#6', hexnote: 0x5A }
            , { index: 118, note: 'A#8', hexnote: 0x76 }
            , { index: 119, note: 'B8', hexnote: 0x77 }
            , { index: 120, note: 'C9', hexnote: 0x78 }
            , { index: 121, note: 'C#9', hexnote: 0x79 }
            , { index: 122, note: 'D9', hexnote: 0x7A }
            , { index: 123, note: 'D#9', hexnote: 0x7B }
            , { index: 124, note: 'E9', hexnote: 0x7C }
            , { index: 125, note: 'F9', hexnote: 0x7D }
            , { index: 126, note: 'F#9', hexnote: 0x7E }
            , { index: 127, note: 'G9', hexnote: 0x7F }
            , { index: 91, note: 'G6', hexnote: 0x5B }
            , { index: 92, note: 'G#6', hexnote: 0x5C }
            , { index: 93, note: 'A6', hexnote: 0x5D }
            , { index: 94, note: 'A#6', hexnote: 0x5E }
            , { index: 95, note: 'B6', hexnote: 0x5F }
            , { index: 96, note: 'C7', hexnote: 0x60 }
            , { index: 97, note: 'C#7', hexnote: 0x61 }
            , { index: 98, note: 'D7', hexnote: 0x62 }
            , { index: 99, note: 'D#7', hexnote: 0x63 }
            , { index: 100, note: 'E7', hexnote: 0x64 }
            , { index: 101, note: 'F7', hexnote: 0x65 }
            , { index: 102, note: 'F#7', hexnote: 0x66 }
            , { index: 103, note: 'G7', hexnote: 0x67 }
            , { index: 104, note: 'G#7', hexnote: 0x68 }
            , { index: 105, note: 'A7', hexnote: 0x69 }
            , { index: 106, note: 'A#7', hexnote: 0x6A }
            , { index: 107, note: 'B7', hexnote: 0x6B }
            , { index: 108, note: 'C8', hexnote: 0x6C }
            , { index: 109, note: 'C#8', hexnote: 0x6D }
            , { index: 110, note: 'D8', hexnote: 0x6E }
            , { index: 111, note: 'D#8', hexnote: 0x6F }
            , { index: 112, note: 'E8', hexnote: 0x70 }
            , { index: 113, note: 'F8', hexnote: 0x71 }
            , { index: 114, note: 'F#8', hexnote: 0x72 }
            , { index: 115, note: 'G8', hexnote: 0x73 }
            , { index: 116, note: 'G#8', hexnote: 0x74 }
            , { index: 117, note: 'A8', hexnote: 0x75 }
            , { index: 118, note: 'A#8', hexnote: 0x76 }
            , { index: 119, note: 'B8', hexnote: 0x77 }
            , { index: 120, note: 'C9', hexnote: 0x78 }
            , { index: 121, note: 'C#9', hexnote: 0x79 }
            , { index: 122, note: 'D9', hexnote: 0x7A }
            , { index: 123, note: 'D#9', hexnote: 0x7B }
            , { index: 124, note: 'E9', hexnote: 0x7C }
            , { index: 125, note: 'F9', hexnote: 0x7D }
            , { index: 126, note: 'F#9', hexnote: 0x7E }
            , { index: 127, note: 'G9', hexnote: 0x7F }
        ];
}        
Midimalist.Utilities = class {
    //notes
    /**
     * NIntToNote params.
     * @param {integer} intnote - MIDI note integer
     */
    NIntToNote(intnote) {  
        let result = Midimalist.notes.find(note => note.index === intnote) || null;
        return result ? result.note: result;
    }
    /**
     * NIntToHex params.
     * @param {integer} intnote - MIDI note integer
     */
    NIntToHex(intnote) {
        let result = Midimalist.notes.find(note => note.index === intnote) || null;
        return result ? result.hexnote : result;
    }
    /**
     * NNoteToInt params.
     * @param {string} notename - MIDI note name
     */
    NNoteToInt(notename) {
        let result = Midimalist.notes.find(note => note.note === notename) || null;
        return result ? result.index : result;
    }
    /**
     * NNoteToHex params.
     * @param {string} notename - MIDI note name
     */
    NNoteToHex(notename) {
        let result = Midimalist.notes.find(note => note.note === notename) || null;
        return result ? result.hexnote : result;
    }
    /**
     * NHexToNote params.
     * @param {hex} notehex - MIDI note hex
     */
    NHexToNote(notehex) {
        let result = Midimalist.notes.find(note => note.hexnote === notehex) || null;
        return result ? result.note : result;
    }
    /**
     * NHexToInt params.
     * @param {hex} notehex - MIDI note hex
     */
    NHexToInt(notehex) {
        let result = Midimalist.notes.find(note => note.hexnote === notehex) || null;
        return result ? result.index : result;
    }
    //values
    /**
     * VIntToHex params.
     * @param {integer} valint - MIDI value integer
     */
    VIntToHex(valint) {
        let result = Midimalist.values.find(value => value.value === valint) || null;
        return result ? result.hexvalue : result;
    }    
    /**
     * VHexToInt params.
     * @param {hex} valhex - MIDI value hex
     */
    VHexToInt(valhex) {
        let result = Midimalist.values.find(value => value.hexvalue === valhex) || null;
        return result ? result.value : result;
    } 
    //chonoffccpc
    /**
     * ChNoteOnIntToHex params.
     * @param {integer} ch - MIDI channel integer
     */
    ChNoteOnIntToHex(ch) {
        let result = Midimalist.chonoffccpc.find(chonoffccpc => chonoffccpc.channel === ch) || null;
        return result ? result.hexon : result;
    }
    /**
     * ChNoteOffIntToHex params.
     * @param {integer} ch - MIDI channel integer
     */
    ChNoteOffIntToHex(ch) {
        let result = Midimalist.chonoffccpc.find(chonoffccpc => chonoffccpc.channel === ch) || null;
        return result ? result.hexoff : result;
    }
    /**
     * ChCcIntToHex params.
     * @param {integer} ch - MIDI channel integer
     */
    ChCcIntToHex(ch) {
        let result = Midimalist.chonoffccpc.find(chonoffccpc => chonoffccpc.channel === ch) || null;
        return result ? result.hexcc : result;
    }
    /**
     * ChPcIntToHex params.
     * @param {integer} ch - MIDI channel integer
     */
    ChPcIntToHex(ch) {
        let result = Midimalist.chonoffccpc.find(chonoffccpc => chonoffccpc.channel === ch) || null;
        return result ? result.hexpc : result;
    }
}
Midimalist.Note = class {
    /**
     * Note constructor.
     * @param {output} output - MIDI device from Devices class
     * @param {bool} play - true = play note - false = note off
     * @param {integer} channel - MIDI channel where to send note [1-16]
     * @param {string} note - note to play
     * @param {integer} velocity - note velocity [0-127]
     * @param {integer} delayon - delay in the execution of the note
     * @param {integer} delayoff - delay in the note's release
     */               
    constructor(output, play = true, channel = 1, note = "C4", velocity = 127, delayon = 0, delayoff = 500) {
        this.output = output;
        this.play = play;
        this.channel = channel;
        this.note = note;
        this.velocity = velocity;
        this.delayon = delayon;
        this.delayoff = delayoff;
        new Midimalist().ConsoleDebug("Note instance created");
    }
    send() {
        let resultMsg = "";
        try {
            const mu = new Midimalist.Utilities();
            let note = mu.NNoteToHex(this.note);
            let channel = Midimalist.chonoffccpc.find(element => element.channel === this.channel);
            if (this.play) {
                this.output.send([channel.hexon, note, this.velocity], performance.now() + this.delayon);
                this.output.send([channel.hexoff, note, 0], performance.now() + this.delayoff);
            } else {
                this.output.send([channel.hexoff, note, 0]);
            }
            resultMsg = `Note.send() OK`;
        } catch (error) {
            resultMsg = `Note.send() KO > ${error.message}`;
        }
        return resultMsg;
    }
}
Midimalist.Pc = class {
    /**
     * Pc constructor.
     * @param {output} output - MIDI device from Devices class
     * @param {integer} channel - MIDI channel where to send note [1-16]
     * @param {integer} program - dprogram to switch to
     */  
    constructor(output, channel = 1, program = 1) {
        this.output = output;
        this.channel = channel;
        this.program = program;
        new Midimalist().ConsoleDebug("Pc instance created");
    }
    send() {
        let resultMsg = "";
        try {
            const mu = new Midimalist.Utilities();                 
            let channel = mu.ChPcIntToHex(this.channel);
            let prg = mu.VIntToHex(this.program -1);
            this.output.send([channel, prg]);
            resultMsg = `Pc.send() OK`;
        } catch (error) {
            resultMsg = `Pc.send() KO > ${error.message}`;
        }
        return resultMsg;
    }
}
Midimalist.Cc = class {
    /**
     * Cc constructor.
     * @param {output} output - MIDI device from Devices class
     * @param {integer} channel - MIDI channel where to send note [1-16]
     * @param {integer} cc - control to change
     * @param {integer} value - value to assign the control
     */  
    constructor(output, channel = 1, cc = 0, value = 0) {
        this.output = output;
        this.channel = channel;
        this.cc = cc;
        this.value = value;
        new Midimalist().ConsoleDebug("Cc instance created");
    }
    send() {
        let resultMsg = "";
        try {
            const mu = new Midimalist.Utilities();                    
            let channel = mu.ChCcIntToHex(this.channel);
            let cc = mu.VIntToHex(this.cc);
            let val = mu.VIntToHex(this.value);
            this.output.send([channel, cc, val]);
            resultMsg = `Cc.send() OK`;
        } catch (error) {
            resultMsg = `Cc.send() KO > ${error.message}`;
        }
        return resultMsg;
    }
}
Midimalist.Devices = class {
    /**
     * Devices constructor.
     * @param {inputs[]} inputs - MIDI inputs Devices
     * @param {outputs[]} outputs - MIDI outputs Devices
     * @param {bool} initialized - MIDI Devices initialized state
     */ 
    constructor() {
        this.inputs = [];
        this.outputs = [];
        this.initialized = false;
    }

    async init() {
        if (!navigator.requestMIDIAccess) {
            new Midimalist().ConsoleDebug("Web MIDI API is not supported in this browser.");
            return false;
        }
        try {
            const midiAccess = await navigator.requestMIDIAccess();
            this.inputs = Array.from(midiAccess.inputs.values());
            this.outputs = Array.from(midiAccess.outputs.values());
            this.initialized = true;
            
            this.inputs.forEach((input) => {
                input.onmidimessage = (event) => {
                    const command = event.data[0] >> 4;
                    let msgtype = "";
                        switch (command) {
                            case 9: // Note On
                                msgtype = "Note On";
                                break;
                            case 8: // Note Off
                                msgtype = "Note Off";
                                break;
                            case 11: // Control Change
                                msgtype = "Control Change";
                                break;
                            case 12: // Program Change
                                msgtype = "Program Change";
                                break;
                            default:
                                msgtype = "Unknown command";                                
                        }
                    // event.data is a Uint8Array, e.g., [0x90, 0x45, 0x7F]
                    new Midimalist().ConsoleDebug(event.data);
                    Midimalist.inputmsg.msg = [input, msgtype, event.data];
                };
            })
              
            // Listen for device connection/disconnection events
            midiAccess.onstatechange = () => {
                new Midimalist().ConsoleDebug("MIDI device state changed");
                // Re-fetch devices if needed, or handle specific port updates
            };
            
            return true;
        } catch (err) {
            new Midimalist().ConsoleDebug(`Failed to initialize MIDI access: ${err}`);
            return false;
        }
    }

    getInputs() {
        return this.initialized ? this.inputs : [];
    }
    getInputByName(devicename) {
        return this.initialized ? this.inputs.find(device => device.name === devicename) : ''; 
    }

    getOutputs() {
        return this.initialized ? this.outputs : [];
    }
    getOutputByName(devicename) {
        return this.initialized ? this.outputs.find(device => device.name === devicename) : ''; 
    }
}
Midimalist.Routing = class {
    /**
     * Routing constructor.
     * @param {outputs[]} outputs - MIDI outputs Devices
     * @param {data} msgdata - MIDI message data to routing
     */ 
    constructor(outputs, msgdata) {
        this.outputs = outputs;
        this.msgdata = msgdata;
        new Midimalist().ConsoleDebug("Routing instance created");
    }
    send() {
        let resultMsg = "";
        try {

            this.outputs.forEach((output) => {            
                output.send(this.msgdata);
            });
            
            resultMsg = `Routing.send() OK`;
        } catch (error) {
            resultMsg = `Routing.send() KO > ${error.message}`;
        }
        return resultMsg;
    }   
}

exports = Midimalist;
