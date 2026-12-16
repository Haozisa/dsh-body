import test from 'node:test';import assert from 'node:assert/strict';
import {runtimeSupported} from '../scripts/runtime-check.mjs';
test('最低运行版本与宿主启动要求一致，旧22和无效版本不会被doctor误报支持',()=>{
 for(const v of ['20.19.0','22.0.0','22.13.0','22.17.9','','not-a-version','22.18.0-rc.1'])assert.equal(runtimeSupported(v),false,v);
 for(const v of ['22.18.0','22.18.1','22.99.0','24.0.0','24.21.0'])assert.equal(runtimeSupported(v),true,v);
});
