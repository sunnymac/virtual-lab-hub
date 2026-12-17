import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
interface Block {index:number;data:string;hash:string;previous:string;nonce:number;difficulty:number}
declare const ChainLab: {newChain():Block[];add(c:Block[], data:string):Block;validate(c:Block[]):boolean[]};
@Component({selector:'app-root',standalone:true,imports:[FormsModule,JsonPipe],template:`<main><h1>Angular Blockchain Dashboard</h1><p>Educational SHA-256 blockchain · Sanjay Makwana</p><label>Block data <input [(ngModel)]="data"></label><button (click)="add()">Mine and append</button><p>{{status}}</p>@for(b of chain; track b.index) {<article><h2>Block {{b.index}}</h2><p>{{b.data}}</p><code>{{b.hash}}</code><button (click)="selected=b">Inspect</button></article>}@if(selected){<pre>{{selected | json}}</pre>}</main>`,styles:[`main{font:16px system-ui;max-width:880px;margin:30px auto;padding:20px}article{border:1px solid #aac;padding:15px;margin:12px 0;border-radius:9px}code{overflow-wrap:anywhere;display:block}button,input{padding:8px;margin:5px}pre{overflow:auto;background:#eef;padding:15px}`]})
class App { chain=ChainLab.newChain(); data='New record'; status='Genesis created'; selected:Block|null=null; add(){if(this.chain.length>=15){this.status='Reset page to add more blocks';return;}ChainLab.add(this.chain,this.data.slice(0,500));this.status=ChainLab.validate(this.chain).every(Boolean)?'Valid chain':'Invalid chain';}}
bootstrapApplication(App).catch(console.error);
