import { expect } from 'chai';
import { describe, it } from 'mocha';

import { ProxyUtils } from '@/core/proxy-utils';
import { parseOne, expectSubset } from '../proxy-parsers/helpers';

const PASSWORD = '0123456789abcdef0123456789abcdef';

describe('Surge tsubasa producer/parser support', function () {
    it('produces Surge [Proxy] line for tsubasa nodes', function () {
        const output = ProxyUtils.produce(
            [
                {
                    name: 'JP GR',
                    type: 'tsubasa',
                    server: '45.8.114.87',
                    port: 47937,
                    password: PASSWORD,
                    udp: true,
                    obfs: true,
                    fec: true,
                    paths: 4,
                },
            ],
            'Surge',
            'external',
        );
        expect(output).to.equal(
            `JP GR=tsubasa,45.8.114.87,47937,password=${PASSWORD},obfs=true,fec=true,paths=4`,
        );
    });

    it('defaults obfs/fec/paths when absent', function () {
        const output = ProxyUtils.produce(
            [
                {
                    name: 'TS Default',
                    type: 'tsubasa',
                    server: 'ts.example.com',
                    port: 15300,
                    password: PASSWORD,
                },
            ],
            'Surge',
            'external',
        );
        expect(output).to.equal(
            `TS Default=tsubasa,ts.example.com,15300,password=${PASSWORD},obfs=false,fec=false,paths=1`,
        );
    });

    it('round-trips through the Surge parser', function () {
        const line = `TSUBASA TEST=tsubasa,45.8.114.87,47937,password=${PASSWORD},obfs=true,fec=true,paths=4`;
        const proxy = parseOne(line);
        expectSubset(proxy, {
            type: 'tsubasa',
            name: 'TSUBASA TEST',
            server: '45.8.114.87',
            port: 47937,
            password: PASSWORD,
            obfs: true,
            fec: true,
            paths: 4,
        });
    });

    it('SurgeMac target delegates to Surge producer', function () {
        const output = ProxyUtils.produce(
            [
                {
                    name: 'DE 1O',
                    type: 'tsubasa',
                    server: '185.244.194.116',
                    port: 20300,
                    password: PASSWORD,
                    obfs: true,
                    fec: true,
                    paths: 4,
                },
            ],
            'SurgeMac',
            'external',
        );
        expect(output).to.equal(
            `DE 1O=tsubasa,185.244.194.116,20300,password=${PASSWORD},obfs=true,fec=true,paths=4`,
        );
    });
});
