import test from 'node:test'
import assert from 'node:assert/strict'
import {apply} from '../lib/public-agent.js'

for(const method of ['schemas','getAll']){
  test(method+'：小窝只保留已注册的 Body 工具，解除挂载时恢复原范围',()=>{
    const expected=['body_status','body_record','body_scene_status','body_room_status','body_future']
    let allowed,dispose
    const tools={
      entries:['shell',...expected,'other_body_status'].map(name=>({name})),
      [method](){return this.entries},
      restrict({allow}){allowed=allow;return ()=>{allowed=null}}
    }
    apply({tools,effect(start){dispose=start()}})
    assert.deepEqual(allowed,expected)
    dispose()
    assert.equal(allowed,null)
  })
}
test('不支持的宿主、无 Body 工具或注册表异常不能放开权限',()=>{
  const run=methods=>apply({tools:{restrict(){assert.fail('unexpected restriction')},...methods},effect:start=>start()})
  assert.throws(()=>run({}),/BODY_TOOL_REGISTRY_UNSUPPORTED/)
  assert.throws(()=>run({getAll:()=>[{name:'shell'}]}),/BODY_TOOLS_UNAVAILABLE/)
  assert.throws(()=>run({schemas(){throw Error('registry offline')},getAll:()=>[{name:'body_status'}]}),/registry offline/)
})
