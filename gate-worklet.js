class Gate extends AudioWorkletProcessor {
 static get parameterDescriptors(){return [{name:'threshold',defaultValue:.003,minValue:0,maxValue:1,automationRate:'k-rate'},{name:'attack',defaultValue:2,minValue:.1,maxValue:40,automationRate:'k-rate'},{name:'release',defaultValue:120,minValue:10,maxValue:1000,automationRate:'k-rate'}]}
 constructor(){super();this.env=0;this.gain=0}
 process(inputs,outputs,p){const input=inputs[0]?.[0],out=outputs[0]?.[0];if(!out)return true;if(!input){out.fill(0);return true}const a=1-Math.exp(-1/(sampleRate*p.attack[0]/1000)),r=1-Math.exp(-1/(sampleRate*p.release[0]/1000)),hold=Math.exp(-1/(sampleRate*.04));for(let i=0;i<out.length;i++){this.env=Math.max(Math.abs(input[i]),this.env*hold);const target=this.env>p.threshold[0]?1:0;this.gain+=(target-this.gain)*(target?a:r);out[i]=input[i]*this.gain}return true}
}registerProcessor('volt-gate',Gate);
