import { parseHash, serializeHash, hasTag, selectedCount } from '../../context/TagContext';
import { describe, it, expect } from 'vitest';

describe('TagContext utils', () => {

    it('parseHash should return empty object if hash is empty', () => {
        expect(parseHash('')).toEqual({});
    });

    it('parseHash should return object with tags with non empty hash', () => {
        expect(parseHash('#?tag[selected]=KK10-02,IK2-01,GXYZ2-02,IK8-01,ERIK-CALIGARI-01,UK1-01,UH-RET-01,IK1-01,GXYZ3-01,IK4-01,KK11-02&tag[interested]=IK2-01,IK8-01,KAA2-02,ESFAA2-01,GXYZ1-01,ESFAA1-01,PCH1-02,GXYZ2-01,IK6-02,UH-RET-01,IK7-02,KK11-02&tag[notinterested]=UK3-01,IK3-01,KK5-01,KK6-01,KTAMK-01,KTAMK-02,UK2-01,KASIS-01,MK1-01,MK1-02,PEK-01,GXYZ1-02,KAA3-01,IK3-02,KK8-01,IK5-01,KK7-02,AA1-01&tag[seura-manuli]=UK1-01,UK3-02,UK2-01,UK1-02,UK2-02,IK1-01&tag[seura-vikunja]=IK2-01,IK2-02,KK10-01')).toEqual({
            'selected': new Set(['KK10-02', 'IK2-01', 'GXYZ2-02', 'IK8-01', 'ERIK-CALIGARI-01', 'UK1-01', 'UH-RET-01', 'IK1-01', 'GXYZ3-01', 'IK4-01', 'KK11-02']),
            'interested': new Set(['IK2-01', 'IK8-01', 'KAA2-02', 'ESFAA2-01', 'GXYZ1-01', 'ESFAA1-01', 'PCH1-02', 'GXYZ2-01', 'IK6-02', 'UH-RET-01', 'IK7-02', 'KK11-02']),
            'notinterested': new Set(['UK3-01', 'IK3-01', 'KK5-01', 'KK6-01', 'KTAMK-01', 'KTAMK-02', 'UK2-01', 'KASIS-01', 'MK1-01', 'MK1-02', 'PEK-01', 'GXYZ1-02', 'KAA3-01', 'IK3-02', 'KK8-01', 'IK5-01', 'KK7-02', 'AA1-01']),
            'seura-manuli': new Set(['UK1-01', 'UK3-02', 'UK2-01', 'UK1-02', 'UK2-02', 'IK1-01']),
            'seura-vikunja': new Set(['IK2-01', 'IK2-02', 'KK10-01'])
        });
    });

    it('parseHash should return object with tags with non empty encoded hash', () => {
        expect(parseHash('#?tag%5Bselected%5D=KK10-02%2CIK2-01%2CGXYZ2-02%2CIK8-01%2CERIK-CALIGARI-01%2CUK1-01%2CUH-RET-01%2CIK1-01%2CGXYZ3-01%2CIK4-01%2CKK11-02&tag%5Binterested%5D=IK2-01%2CIK8-01%2CKAA2-02%2CESFAA2-01%2CGXYZ1-01%2CESFAA1-01%2CPCH1-02%2CGXYZ2-01%2CIK6-02%2CUH-RET-01%2CIK7-02%2CKK11-02&tag%5Bnotinterested%5D=UK3-01%2CIK3-01%2CKK5-01%2CKK6-01%2CKTAMK-01%2CKTAMK-02%2CUK2-01%2CKASIS-01%2CMK1-01%2CMK1-02%2CPEK-01%2CGXYZ1-02%2CKAA3-01%2CIK3-02%2CKK8-01%2CIK5-01%2CKK7-02%2CAA1-01&tag%5Bseura-manuli%5D=UK1-01%2CUK3-02%2CUK2-01%2CUK1-02%2CUK2-02%2CIK1-01&tag%5Bseura-vikunja%5D=IK2-01%2CIK2-02%2CKK10-01')).toEqual({
            'selected': new Set(['KK10-02', 'IK2-01', 'GXYZ2-02', 'IK8-01', 'ERIK-CALIGARI-01', 'UK1-01', 'UH-RET-01', 'IK1-01', 'GXYZ3-01', 'IK4-01', 'KK11-02']),
            'interested': new Set(['IK2-01', 'IK8-01', 'KAA2-02', 'ESFAA2-01', 'GXYZ1-01', 'ESFAA1-01', 'PCH1-02', 'GXYZ2-01', 'IK6-02', 'UH-RET-01', 'IK7-02', 'KK11-02']),
            'notinterested': new Set(['UK3-01', 'IK3-01', 'KK5-01', 'KK6-01', 'KTAMK-01', 'KTAMK-02', 'UK2-01', 'KASIS-01', 'MK1-01', 'MK1-02', 'PEK-01', 'GXYZ1-02', 'KAA3-01', 'IK3-02', 'KK8-01', 'IK5-01', 'KK7-02', 'AA1-01']),
            'seura-manuli': new Set(['UK1-01', 'UK3-02', 'UK2-01', 'UK1-02', 'UK2-02', 'IK1-01']),
            'seura-vikunja': new Set(['IK2-01', 'IK2-02', 'KK10-01'])
        });
    });

    it('serializeHash should return empty string if state is empty', () => {
        expect(serializeHash({})).toEqual('#?');
    });

    it('serializeHash should return encoded string with tags if state is not empty', () => {
        expect(serializeHash({
            'selected': new Set(['KK10-02', 'IK2-01', 'GXYZ2-02', 'IK8-01', 'ERIK-CALIGARI-01', 'UK1-01', 'UH-RET-01', 'IK1-01', 'GXYZ3-01', 'IK4-01', 'KK11-02']),
            'interested': new Set(['IK2-01', 'IK8-01', 'KAA2-02', 'ESFAA2-01', 'GXYZ1-01', 'ESFAA1-01', 'PCH1-02', 'GXYZ2-01', 'IK6-02', 'UH-RET-01', 'IK7-02', 'KK11-02']),
            'notinterested': new Set(['UK3-01', 'IK3-01', 'KK5-01', 'KK6-01', 'KTAMK-01', 'KTAMK-02', 'UK2-01', 'KASIS-01', 'MK1-01', 'MK1-02', 'PEK-01', 'GXYZ1-02', 'KAA3-01', 'IK3-02', 'KK8-01', 'IK5-01', 'KK7-02', 'AA1-01']),
            'seura-manuli': new Set(['UK1-01', 'UK3-02', 'UK2-01', 'UK1-02', 'UK2-02', 'IK1-01']),
            'seura-vikunja': new Set(['IK2-01', 'IK2-02', 'KK10-01'])
        })).toEqual('#?tag%5Bselected%5D=KK10-02%2CIK2-01%2CGXYZ2-02%2CIK8-01%2CERIK-CALIGARI-01%2CUK1-01%2CUH-RET-01%2CIK1-01%2CGXYZ3-01%2CIK4-01%2CKK11-02&tag%5Binterested%5D=IK2-01%2CIK8-01%2CKAA2-02%2CESFAA2-01%2CGXYZ1-01%2CESFAA1-01%2CPCH1-02%2CGXYZ2-01%2CIK6-02%2CUH-RET-01%2CIK7-02%2CKK11-02&tag%5Bnotinterested%5D=UK3-01%2CIK3-01%2CKK5-01%2CKK6-01%2CKTAMK-01%2CKTAMK-02%2CUK2-01%2CKASIS-01%2CMK1-01%2CMK1-02%2CPEK-01%2CGXYZ1-02%2CKAA3-01%2CIK3-02%2CKK8-01%2CIK5-01%2CKK7-02%2CAA1-01&tag%5Bseura-manuli%5D=UK1-01%2CUK3-02%2CUK2-01%2CUK1-02%2CUK2-02%2CIK1-01&tag%5Bseura-vikunja%5D=IK2-01%2CIK2-02%2CKK10-01');
    });

    it("hasTag should return false if tag is not active", () => {
        expect(hasTag(parseHash('#?tag[selected]=a,b,c&tag[interested]=d,e'), 'selected', 'foobar')).toBe(false);
    });

    it("hasTag should return true if tag is active", () => {
        expect(hasTag(parseHash('#?tag[selected]=a,b,c&tag[interested]=d,e'), 'selected', 'a')).toBe(true);
    });

    it("hasTag should return false if tag is non-existing", () => {
        expect(hasTag(parseHash('#?tag[selected]=a,b,c&tag[interested]=d,e'), 'unavailable', 'a')).toBe(false);
    });

    it("hasTag should return false if tag is empty", () => {
        expect(hasTag({ 'empty': new Set() }, 'empty', 'a')).toBe(false);
    });
    
    it('selectedCount should return count of tagged tags', () => {
        expect(selectedCount(parseHash('#?tag[selected]=a,b,c&tag[interested]=d,e'))).toBe(5);
    });
    it('selectedCount should return 0 if no tags are active', () => {
        expect(selectedCount(parseHash('#?tag[selected]=&tag[interested]='))).toBe(0);
    });
});