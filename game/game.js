// ============================================================
// 冰雪家园 · 休闲采集建造
// ============================================================

const CONFIG = {
    MAP_WIDTH: 2000, MAP_HEIGHT: 2000, TILE_SIZE: 60, SNOW_PARTICLES: 100,
    PLAYER_SPEED: 2.4, PLAYER_RADIUS: 18, PLAYER_HP: 150,
    PLAYER_ATK: 28, PLAYER_ATK_RANGE: 180, PLAYER_ATK_CD: 0.5, // 射程适中
    WOOD_COUNT: 40, STONE_COUNT: 26, COAL_COUNT: 16,
    ENEMY_COUNT: 18, ENEMY_SPEED: 1.0, ENEMY_HP: 45, ENEMY_ATK: 8, WOLF_RATIO: 0.65,
    ENEMY_DETECT_RANGE: 130, ENEMY_ATK_RANGE: 30,
    JOYSTICK_RADIUS: 55, JOYSTICK_KNOB: 22,
    // 家园设置
    HOME_X: 1000, HOME_Y: 1000, HOME_RADIUS: 240,
    HOME_HP: 800, // 家园血量
    // 攻城波次
    SIEGE_INTERVAL: 25, // 后续波次间隔25秒
    SIEGE_FIRST_WAVE: 25, // 第一波攻城时间
    SIEGE_ENEMY_COUNT: 3,
    SIEGE_ENEMY_HP: 40,
    SIEGE_ENEMY_ATK: 3,
    SIEGE_ENEMY_SPEED: 1.2,
    // 资源刷新
    RESOURCE_RESPAWN_TIME: 5,
    ENEMY_RESPAWN_TIME: 7,
    // 建筑产出间隔
    FURNACE_PRODUCE_TIME: 14,
    BARBECUE_PRODUCE_TIME: 16,
    STORAGE_PRODUCE_TIME: 22,
    // 玩家远程弹道
    PLAYER_PROJECTILE_SPEED: 8, // 弹道更快
    // 新资源
    IRON_COUNT: 0, CRYSTAL_COUNT: 0, // 阶段2才出现
    // 采集设置
    COLLECT_RANGE: 80, // 资源拾取范围（碰到就直接采集）
    BUILD_TRIGGER_RANGE: 40, // 建造触发范围（与画面红圈半径一致）
    DELIVER_RANGE: 160, // 交付范围
};

// ---- 建造点配置 ----
const BUILD_SPOTS_PHASE1 = [
    // 激光塔 - 左上、右下对角
    { id:'tower1',    name:'激光塔',   icon:'🔴', offsetX:-130, offsetY:-130, cost:{wood:15,stone:12,coal:6},buildTime:3, type:'TOWER',     desc:'自动激光射击敌人', phase:1 },
    { id:'tower2',    name:'激光塔',   icon:'🔴', offsetX:130,  offsetY:130,  cost:{wood:15,stone:12,coal:6},buildTime:3, type:'TOWER',     desc:'自动激光射击敌人', phase:1 },
    // 工作台 - 正中央
    { id:'workbench', name:'工作台', icon:'🔨', offsetX:0,    offsetY:0,    cost:{wood:12,stone:8,coal:5}, buildTime:2, type:'WORKBENCH', desc:'攻击力+10 建筑效率+30%', phase:1 },
    // 火炉 - 正上
    { id:'furnace',   name:'火炉',   icon:'🔥', offsetX:0,    offsetY:-130, cost:{wood:12,meat:6},         buildTime:2, type:'FURNACE',   desc:'定期产出热汤 回血+暖', phase:1 },
    // 烧烤架 - 正右
    { id:'barbecue',  name:'烧烤架', icon:'🍖', offsetX:130,  offsetY:0,    cost:{wood:8,meat:8},          buildTime:1.5, type:'BARBECUE', desc:'定期产出烤肉 回血', phase:1 },
    // 仓库 - 正左
    { id:'storage',   name:'仓库',   icon:'📦', offsetX:-130, offsetY:0,    cost:{wood:18,stone:12},       buildTime:2.5, type:'STORAGE', desc:'定期产出资源', phase:1 },
    // 栅栏 - 正下方（靠近围栏边缘）
    { id:'fence1',    name:'栅栏',   icon:'🪵', offsetX:0,    offsetY:180,  cost:{wood:10,meat:4},         buildTime:1.5, type:'FENCE',     desc:'修复家园+80HP', phase:1 },
];

const BUILD_SPOTS_PHASE2 = [
    // ===== 二阶段建筑：使用外圈位置(200~280范围)，避开所有一阶段位置 =====
    // 一阶段占位: (-130,-130)(130,130)(0,0)(0,-130)(130,0)(-130,0)(0,180)
    // 医疗站 - 左下外圈
    { id:'medic',      name:'医疗站', icon:'💊', offsetX:-200,offsetY:200,  cost:{wood:25,stone:18,iron:12},        buildTime:3, type:'MEDIC',     desc:'定期产出治疗药剂 大幅回血', phase:2 },
    // 铁匠铺 - 右上外圈
    { id:'blacksmith', name:'铁匠铺', icon:'⚒️', offsetX:200, offsetY:-200, cost:{wood:22,stone:25,iron:18,coal:10},buildTime:3.5,type:'BLACKSMITH', desc:'攻击力+15 箭塔伤害+50%', phase:2 },
    // 水晶矿机 - 正上外圈
    { id:'crystalMine',name:'水晶矿机',icon:'💎',offsetX:0,   offsetY:-250, cost:{stone:30,iron:20,coal:15},       buildTime:4, type:'CRYSTAL_MINE',desc:'定期产出水晶', phase:2 },
    // 大仓库 - 正右外圈
    { id:'advStorage', name:'大仓库', icon:'🏗️', offsetX:250, offsetY:0,    cost:{wood:30,stone:30,iron:18},       buildTime:3, type:'ADV_STORAGE',desc:'高级仓库 产出铁矿和稀有资源', phase:2 },
    // 加固栅栏 - 正左外圈
    { id:'fence2',     name:'加固栅栏', icon:'🛡️', offsetX:-250, offsetY:0, cost:{wood:18,stone:14,iron:8},buildTime:2, type:'FENCE2',     desc:'修复家园+150HP +最大血量', phase:2 },
    // 魔法塔 - 正下外圈
    { id:'magicTower', name:'魔法塔', icon:'🔮', offsetX:0,   offsetY:250,  cost:{stone:22,iron:14,crystal:8},     buildTime:4, type:'MAGIC_TOWER',desc:'范围魔法攻击 伤害更高', phase:2 },
    // 瞭望塔 - 右下外圈
    { id:'watchtower', name:'瞭望塔', icon:'🗼', offsetX:200, offsetY:200,  cost:{wood:25,stone:22,iron:14,crystal:6},buildTime:3.5,type:'WATCHTOWER',desc:'超远射程 减缓敌人速度', phase:2 },
];

let BUILD_SPOTS = [...BUILD_SPOTS_PHASE1];

// ---- 工具 ----
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function lerp(a,b,t){return a+(b-a)*t}
function clamp(v,mn,mx){return Math.max(mn,Math.min(mx,v))}
function randRange(a,b){return a+Math.random()*(b-a)}
function randInt(a,b){return Math.floor(randRange(a,b+1))}
function angle(a,b){return Math.atan2(b.y-a.y,b.x-a.x)}

const COLORS = {
    meat:'#e06060',meatCooked:'#c87040',gold:'#ffd700',
    enemy:'#ff5555',animal:'#c8a070',
};

const RESOURCE_TYPES = {
    WOOD:{name:'木材',color:'#8B6914',size:18},
    STONE:{name:'石头',color:'#808890',size:16},
    COAL:{name:'煤炭',color:'#333',size:14},
    IRON:{name:'铁矿',color:'#6688AA',size:16},
    CRYSTAL:{name:'水晶',color:'#AA66FF',size:14},
};

let canvas,ctx,gameState='loading',camera={x:0,y:0};
let screenW,screenH,dpr=1;
let dayTime=0;
let dayNightPhase=0;

const input={joystick:{active:false,startX:0,startY:0,dx:0,dy:0},touchId:null,mouseDown:false,keys:{},tapX:0,tapY:0,tapped:false};

let player=null,resources=[],enemies=[],buildings=[];
let particles=[],snowflakes=[],floatingTexts=[],bullets=[];
let playerProjectiles=[]; // 玩家远程弹道
let towerEffects=[]; // 箭塔攻击特效
let homeSpots=[];
let workers=[]; // 仓库小人
let resourceRespawnTimer=0, enemyRespawnTimer=0;
let homeHp=CONFIG.HOME_HP, homeMaxHp=CONFIG.HOME_HP;
let fenceLevel = 0; // 围栏等级: 0=基础, 1=栅栏升级, 2=加固栅栏
let fenceUpgradeFlash = 0; // 围栏升级闪光计时
let siegeTimer=CONFIG.SIEGE_FIRST_WAVE;
let siegeWave=0;
let siegeEnemies=[];
let drops=[];
let siegeWarning=0;
let screenHitFlash=0; // 受击屏幕闪红计时器
let homeHitFlash=0; // 家园受击屏幕闪红
let homeHitWarningText=''; // 家园受击大字警告
let homeHitWarningTimer=0; // 家园受击警告持续时间
let siegeWaveTotalEnemies=0; // 当前波次总敌人数
let siegeWaveKilledEnemies=0; // 当前波次已击杀数
let _waveRewardGiven=false; // 当前波次是否已给过奖励

// === 敌方城邦系统 ===
let enemyCamps=[]; // 敌方城邦营地
let campRaidParties=[]; // 城邦出击的突袭小队
let raidWarning=0;
let raidWarningText='';

// === 阶段系统 ===
let gamePhase=1; // 当前阶段
let phaseTransition=0; // 阶段过渡动画
let expandNotice=''; // 扩展提示
let expandNoticeTimer=0;

// === 守城奖励系统（三选一） ===
let buffSelectionActive=false;
let buffOptions=[];
let selectedBuff=null;
let buffNotifyTimer=0;
// ★ 稀有度系统定义 ★
const BUFF_RARITY = {
    COMMON:    { label:'普通', color:'#CCCCCC', bgColor:'rgba(60,60,60,0.92)',   borderColor:'#AAAAAA', glowColor:'rgba(180,180,180,0.4)', labelBg:'rgba(150,150,150,0.3)' },
    RARE:      { label:'稀有', color:'#4FC3F7', bgColor:'rgba(15,35,70,0.92)',   borderColor:'#4FC3F7', glowColor:'rgba(79,195,247,0.5)',  labelBg:'rgba(79,195,247,0.2)' },
    EPIC:      { label:'史诗', color:'#BA68C8', bgColor:'rgba(50,15,60,0.92)',   borderColor:'#BA68C8', glowColor:'rgba(186,104,200,0.5)', labelBg:'rgba(186,104,200,0.2)' },
    LEGENDARY: { label:'传奇', color:'#FFD700', bgColor:'rgba(60,45,10,0.92)',   borderColor:'#FFD700', glowColor:'rgba(255,215,0,0.5)',   labelBg:'rgba(255,215,0,0.2)' },
    MYTHIC:    { label:'神话', color:'#FF4444', bgColor:'rgba(60,10,10,0.92)',   borderColor:'#FF4444', glowColor:'rgba(255,68,68,0.6)',   labelBg:'rgba(255,68,68,0.25)' },
};

const ALL_BUFFS = [
    // 普通（白）
    { id:'atkUp',     name:'⚔️ 攻击强化',   desc:'攻击力+12',         rarity:'COMMON',    apply:()=>{player.atk+=12;}, condition:()=>true },
    { id:'hpUp',      name:'❤️ 生命强化',    desc:'最大生命+30',       rarity:'COMMON',    apply:()=>{player.maxHp+=30;player.hp+=30;}, condition:()=>true },
    { id:'speedUp',   name:'👟 移速提升',   desc:'移速+0.4',          rarity:'COMMON',    apply:()=>{player.speed+=0.4;}, condition:()=>true },
    { id:'homeHeal',  name:'🏠 家园修复',   desc:'家园回复100HP',     rarity:'COMMON',    apply:()=>{homeHp=Math.min(homeMaxHp,homeHp+100);}, condition:()=>homeHp<homeMaxHp },
    // 稀有（蓝）
    { id:'atkSpd',    name:'⚡ 攻速提升',   desc:'攻击CD-20%',       rarity:'RARE',      apply:()=>{CONFIG.PLAYER_ATK_CD*=0.8;}, condition:()=>true },
    { id:'warmth',    name:'🔥 保暖达人',   desc:'体温下降减缓50%',   rarity:'RARE',      apply:()=>{player._warmthResist=(player._warmthResist||1)*0.5;}, condition:()=>true },
    { id:'rangeUp',   name:'🎯 射程提升',   desc:'攻击范围+30',       rarity:'RARE',      apply:()=>{player.atkRange+=30;}, condition:()=>true },
    { id:'regen',     name:'💚 生命恢复',   desc:'持续回血 2HP/秒',   rarity:'RARE',      apply:()=>{player._regenRate=(player._regenRate||0)+2;}, condition:()=>true },
    // 史诗（紫）
    { id:'towerAtk',  name:'🏰 激光强化',   desc:'所有激光塔伤害+50%',rarity:'EPIC',      apply:()=>{player._towerBonus=(player._towerBonus||1)*1.5;}, condition:()=>buildings.some(b=>b.type==='TOWER') },
    { id:'towerRange',name:'📡 激光射程',   desc:'激光塔射程+80',     rarity:'EPIC',      apply:()=>{buildings.filter(b=>b.type==='TOWER').forEach(b=>b.atkRange+=80);}, condition:()=>buildings.some(b=>b.type==='TOWER') },
    { id:'magicBoost',name:'🔮 魔法增强',   desc:'魔法塔伤害+60%',   rarity:'EPIC',      apply:()=>{buildings.filter(b=>b.type==='MAGIC_TOWER').forEach(b=>{b.atk=Math.floor(b.atk*1.6);});}, condition:()=>buildings.some(b=>b.type==='MAGIC_TOWER') },
    // 传奇（金）
    { id:'critChance',name:'💥 暴击概率',   desc:'20%概率双倍伤害',   rarity:'LEGENDARY', apply:()=>{player._critChance=(player._critChance||0)+0.2;}, condition:()=>!player._critChance },
    { id:'watchBoost',name:'🗼 瞭望增强',   desc:'瞭望塔射程+100',   rarity:'LEGENDARY', apply:()=>{buildings.filter(b=>b.type==='WATCHTOWER').forEach(b=>b.atkRange+=100);}, condition:()=>buildings.some(b=>b.type==='WATCHTOWER') },
];

// === 资源矿脉系统 ===
let resourceDeposits=[]; // 资源矿脉点 {x,y,type,richness,resources[],guardians[],cleared,name,radius}
const DEPOSIT_CONFIGS = {
    // 阶段1小资源点（无守卫，离营地近）
    SMALL_WOOD:  { name:'小树丛', type:'WOOD',  richness:4,  radius:50,  guardCount:0, guardType:'none',  color:'#4CAF50', phase:1 },
    SMALL_STONE: { name:'碎石堆', type:'STONE', richness:3,  radius:45,  guardCount:0, guardType:'none',  color:'#90A4AE', phase:1 },
    SMALL_COAL:  { name:'露天煤层', type:'COAL', richness:3,  radius:45,  guardCount:0, guardType:'none',  color:'#555555', phase:1 },
    SMALL_MIXED: { name:'野外杂物', type:'MIXED',richness:3,  radius:50,  guardCount:0, guardType:'none',  color:'#C8A060', phase:1 },
    // 阶段1大资源点（有守卫，离营地远）
    WOOD_GROVE:  { name:'树林', type:'WOOD',  richness:8,  radius:90,  guardCount:2, guardType:'wolf',  color:'#2E7D32', phase:1 },
    STONE_QUARRY:{ name:'采石场', type:'STONE', richness:7,  radius:80,  guardCount:2, guardType:'orc',   color:'#707880', phase:1 },
    COAL_MINE:   { name:'煤矿', type:'COAL',  richness:6,  radius:70,  guardCount:3, guardType:'orc',   color:'#333333', phase:1 },
    MIXED_CAMP:  { name:'野外营地', type:'MIXED', richness:5,  radius:85,  guardCount:3, guardType:'mixed', color:'#AA8855', phase:1 },
    // 阶段2矿脉
    IRON_VEIN:   { name:'铁矿脉', type:'IRON',  richness:8,  radius:85,  guardCount:4, guardType:'elite', color:'#5A7A9A', phase:2 },
    CRYSTAL_CAVE:{ name:'水晶洞', type:'CRYSTAL',richness:6,  radius:75,  guardCount:4, guardType:'elite', color:'#9966CC', phase:2 },
    TREASURE:    { name:'宝藏遗迹', type:'TREASURE',richness:10,radius:100, guardCount:5, guardType:'elite', color:'#D4A040', phase:2 },
};

function roundRect(ctx,x,y,w,h,r){
    // r可以是数字或数组[topLeft, topRight, bottomRight, bottomLeft]
    let tl,tr,br,bl;
    if(Array.isArray(r)){tl=r[0];tr=r[1];br=r[2];bl=r[3];}else{tl=tr=br=bl=r;}
    ctx.beginPath();ctx.moveTo(x+tl,y);ctx.lineTo(x+w-tr,y);ctx.arcTo(x+w,y,x+w,y+tr,tr);ctx.lineTo(x+w,y+h-br);ctx.arcTo(x+w,y+h,x+w-br,y+h,br);ctx.lineTo(x+bl,y+h);ctx.arcTo(x,y+h,x,y+h-bl,bl);ctx.lineTo(x,y+tl);ctx.arcTo(x,y,x+tl,y,tl);ctx.closePath();
}

// ============================================================
// 3D 等距渲染系统 - 真·45度俯视角
// ============================================================
const ISO = {
    Y_SCALE: 1.0,        // Y轴不再压缩，保持1:1比例（圆形不变形）
    SHADOW_SQUASH: 0.5,  // 阴影椭圆Y压缩（保留3D俯视感）
    SHADOW_OFFSET_X: 5,  // 阴影X偏移
    SHADOW_OFFSET_Y: 3,  // 阴影Y偏移
    HEIGHT_SCALE: 0.85,  // 实体高度缩放
};

// 世界坐标转等距屏幕坐标（含相机偏移 + Y压缩）
function toIsoScreen(wx, wy) {
    return {
        x: wx - camera.x,
        y: (wy - camera.y) * ISO.Y_SCALE
    };
}

// 绘制高品质等距阴影（多层柔和椭圆）
function drawIsoShadow(sx, sy, rx, ry, alpha) {
    ctx.save();
    const SQ = ISO.SHADOW_SQUASH; // 阴影压扁系数
    // 外层柔和模糊阴影（更大更扁，体现俯视角）
    const outerRx = rx * 1.6, outerRy = ry * 0.3 * SQ;
    ctx.fillStyle = `rgba(0,0,40,${(alpha || 0.25) * 0.3})`;
    ctx.beginPath();
    ctx.ellipse(sx + 3, sy + 7, outerRx, outerRy * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // 主阴影
    ctx.fillStyle = `rgba(0,0,40,${alpha || 0.25})`;
    ctx.beginPath();
    ctx.ellipse(sx + 2, sy + 5, rx * 1.4, ry * 0.35 * SQ, 0, 0, Math.PI * 2);
    ctx.fill();
    // 核心深色
    ctx.fillStyle = `rgba(0,0,40,${(alpha || 0.25) * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(sx, sy + 4, rx * 0.8, ry * 0.18 * SQ, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

// ======================== 掉落物 ========================
class Drop {
    constructor(x,y,type){
        this.x=x;this.y=y;this.type=type; // 'hotSoup','cookedMeat','wood','stone','coal','iron','crystal','healPotion'
        this.bobPhase=Math.random()*Math.PI*2;
        this.life=60;
        this.radius=10;
        this.glow=0;
    }
    update(dt){
        this.bobPhase+=dt*3;
        this.life-=dt;
        this.glow+=dt*4;
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-350||px>screenW+350||py<-40||py>screenH+40)return;
        const bob=Math.sin(this.bobPhase)*3;
        ctx.save();ctx.translate(px,py+bob-4);

        // 发光效果
        const glowAlpha=0.15+Math.sin(this.glow)*0.08;
        const glowColor=this.type==='hotSoup'?'rgba(255,150,50,':this.type==='crystal'?'rgba(170,100,255,':this.type==='healPotion'?'rgba(100,255,150,':'rgba(255,200,50,';
        ctx.fillStyle=glowColor+glowAlpha+')';
        ctx.beginPath();ctx.arc(0,0,16,0,Math.PI*2);ctx.fill();

        // 绘制图标
        ctx.font='18px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
        if(this.type==='hotSoup') ctx.fillText('🍲',0,0);
        else if(this.type==='cookedMeat') ctx.fillText('🍖',0,0);
        else if(this.type==='wood') ctx.fillText('🪵',0,0);
        else if(this.type==='stone') ctx.fillText('🪨',0,0);
        else if(this.type==='coal') ctx.fillText('⚫',0,0);
        else if(this.type==='iron') ctx.fillText('⛏️',0,0);
        else if(this.type==='crystal') ctx.fillText('💎',0,0);
        else if(this.type==='healPotion') ctx.fillText('💊',0,0);

        // 标签
        ctx.font='9px Arial';ctx.fillStyle='#FFF';ctx.textBaseline='top';
        const labels={hotSoup:'热汤',cookedMeat:'烤肉',wood:'木材',stone:'石头',coal:'煤炭',iron:'铁矿',crystal:'水晶',healPotion:'药剂'};
        ctx.fillText(labels[this.type]||'',0,12);

        // 拾取范围提示
        if(player&&dist(player,this)<CONFIG.COLLECT_RANGE+5){
            ctx.strokeStyle='rgba(255,215,0,0.5)';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);
            ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
        }
        ctx.restore();
    }
}

// ======================== 攻城敌人 ========================
class SiegeEnemy {
    constructor(x,y,wave){
        this.x=x;this.y=y;this.radius=18;
        // 第三波开始数值大幅提升
        const isHardMode = wave >= 3;
        const hardBonus = isHardMode ? (wave - 2) : 0;
        this.hp=CONFIG.SIEGE_ENEMY_HP + wave*6 + hardBonus*15;
        this.maxHp=this.hp;
        this.speed=CONFIG.SIEGE_ENEMY_SPEED + (isHardMode ? 0.15 + hardBonus*0.05 : 0);
        this.atk=CONFIG.SIEGE_ENEMY_ATK + Math.floor(wave*1.5) + (isHardMode ? hardBonus*2 : 0);
        this.playerAtk=4+Math.floor(wave*0.5) + (isHardMode ? hardBonus : 0);
        this.dir=0;this.atkCd=0;
        this.walkFrame=0;this.frameIndex=0;this.flash=0;
        this.facingRight=true;
        this.state='siege';
        this.targetX=CONFIG.HOME_X;this.targetY=CONFIG.HOME_Y;
        this._wave=wave; // 记录波次用于绘制
    }
    takeDamage(d){this.hp-=d;this.flash=1;if(this.hp<=0)this.die();}
    die(){
        siegeWaveKilledEnemies++; // 攻城敌人击杀计数
        // 掉落资源
        const loot=['wood','stone','coal','meat'];
        if(gamePhase>=2) loot.push('iron');
        loot.forEach(t=>{
            if(t==='meat') player.inventory.meat++;
            else player.inventory[t]++;
            const name=t==='wood'?'木材':t==='stone'?'石头':t==='coal'?'煤炭':t==='iron'?'铁矿':'肉';
            addFloatingText(this.x+randRange(-10,10),this.y-20+randRange(-10,10),`+1 ${name}`,'#ffd700');
        });
        for(let i=0;i<15;i++)addParticle(this.x+randRange(-15,15),this.y+randRange(-15,15),'#FF4444',1,3);
    }
    update(dt){
        if(this.flash>0)this.flash-=dt*4;
        if(this.atkCd>0)this.atkCd-=dt;
        const distHome=dist(this,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y});
        const dp=dist(this,player);

        // 如果玩家在附近且挡路，先攻击玩家
        if(dp<50&&this.atkCd<=0){
            player.takeDamage(this.playerAtk);this.atkCd=1.2;
            addFloatingText(player.x,player.y-30,`-${this.playerAtk}`,'#ff5555');
        }

        // ★ 四面八方冲向营地围栏 ★
        this.dir=angle(this,{x:this.targetX,y:this.targetY});
        const fenceR = CONFIG.HOME_RADIUS - 10; // 围栏半径
        if(distHome > fenceR){
            // 还没到围栏，继续冲
            this.x+=Math.cos(this.dir)*this.speed;
            this.y+=Math.sin(this.dir)*this.speed;
        } else if(this.atkCd<=0){
            // 到达围栏边缘，攻击围栏（扣家园血）
            // 把自己推回围栏外面
            const pushDir = angle({x:CONFIG.HOME_X,y:CONFIG.HOME_Y}, this);
            this.x = CONFIG.HOME_X + Math.cos(pushDir) * (fenceR + 5);
            this.y = CONFIG.HOME_Y + Math.sin(pushDir) * (fenceR + 5);
            // 攻击围栏（扣家园血）
            homeHp-=this.atk;
            this.atkCd=2;
            addFloatingText(this.x+randRange(-15,15),this.y-30,`围栏 -${this.atk}`,'#FF4444');
            for(let i=0;i<5;i++)addParticle(this.x+randRange(-10,10),this.y+randRange(-10,10),'#FF6644',1,2);
            // ★ 家园被打屏幕闪红 + 大字警告 ★
            homeHitFlash=0.5;
            const homeP=homeHp/homeMaxHp;
            if(homeP<0.3){
                homeHitWarningText='⚠️ 家园危急！快回防！';
                homeHitWarningTimer=2.5;
            } else if(homeP<0.6){
                homeHitWarningText='🏠 家园正在被攻击！';
                homeHitWarningTimer=2.0;
            } else {
                homeHitWarningText='🏠 家园遭到攻击！';
                homeHitWarningTimer=1.5;
            }
            if(homeHp<=0){homeHp=0;endGame();}
        }

        this.walkFrame+=dt*6;this.frameIndex=Math.floor(this.walkFrame)%4;
        this.facingRight=Math.cos(this.dir)>=0;
        this.x=clamp(this.x,30,CONFIG.MAP_WIDTH-30);
        this.y=clamp(this.y,30,CONFIG.MAP_HEIGHT-30);
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-350||px>screenW+350||py<-60||py>screenH+60)return;
        const isHard = this._wave >= 3;
        // 红色警告光环（高波次更大更亮）
        ctx.save();ctx.globalAlpha=isHard?0.25:0.15;ctx.fillStyle='#FF0000';
        ctx.beginPath();ctx.ellipse(px,py,isHard?32:25,(isHard?32:25)*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();ctx.restore();
        // 高波次额外火焰特效
        if(isHard){
            const flk=Math.sin(performance.now()/100+this.x)*0.3;
            ctx.save();ctx.globalAlpha=0.3+flk;ctx.fillStyle='#FF4400';
            ctx.beginPath();ctx.ellipse(px,py-12,8,12,0,0,Math.PI*2);ctx.fill();ctx.restore();
        }
        // 等距阴影
        drawIsoShadow(px, py, 18, 14, 0.22);
        if(this.flash>0)ctx.globalAlpha=0.5+Math.sin(this.flash*20)*0.5;
        // 使用敌人精灵但带红色标记
        const sp=SPRITES.enemies[this.frameIndex];
        if(sp){ctx.save();ctx.translate(px,py-8);if(!this.facingRight)ctx.scale(-1,1);ctx.drawImage(sp,-sp.width/2,-sp.height/2+4);ctx.restore();}
        ctx.globalAlpha=1;
        // 攻城标志（高波次显示不同）
        ctx.fillStyle=isHard?'#FF0000':'#FF2222';ctx.font='bold 10px Arial';ctx.textAlign='center';
        ctx.fillText(isHard?'🔥攻城':'⚔️攻城',px,py-34-8);
        drawHPBar(px,py-28-8,36,this.hp,this.maxHp,isHard?'#FF0000':'#FF2222');
    }
}

// ======================== 家园建造点 ========================
class HomeSpot {
    constructor(cfg) {
        this.id = cfg.id;
        this.name = cfg.name;
        this.icon = cfg.icon;
        this.x = CONFIG.HOME_X + cfg.offsetX;
        this.y = CONFIG.HOME_Y + cfg.offsetY;
        this.cost = cfg.cost;
        this.buildTime = cfg.buildTime;
        this.type = cfg.type;
        this.desc = cfg.desc;
        this.built = false;
        this.building = null; // 建好后的建筑引用
        this.progress = 0; // 建造进度 0~1
        this.isBuilding = false; // 正在建造
        this.playerOnSpot = false; // 玩家是否站在建造点上
        this.pulse = Math.random() * Math.PI * 2;
        this.builtFlashTimer = 0; // 建成后绿色闪烁计时（秒）
    }
    canBuild() {
        if (this.built) return false;
        if (this.isBuilding) return false; // 已经在建造中
        // 检查玩家是否有足够材料一次性支付
        return player && Object.entries(this.cost).every(([k, v]) => (player.inventory[k] || 0) >= v);
    }
    startBuild() {
        if (this.built || this.isBuilding) return;
        // 一次性扣除所有材料
        for (const [k, v] of Object.entries(this.cost)) {
            player.inventory[k] -= v;
            const resName = {wood:'木材',stone:'石头',coal:'煤炭',iron:'铁矿',crystal:'水晶',meat:'肉'}[k]||k;
            addFloatingText(this.x + randRange(-15,15), this.y - 30, `-${v} ${resName}`, '#FF8844');
        }
        this.isBuilding = true;
        this.progress = 0;
        addFloatingText(this.x, this.y - 40, `开始建造 ${this.name}`, '#4FC3F7');
    }
    update(dt) {
        this.pulse += dt * 2;
        // 建成闪烁倒计时
        if (this.builtFlashTimer > 0) {
            this.builtFlashTimer -= dt;
        }
        // 检测玩家是否站在建造点上
        const onSpot = player && dist(player, this) < CONFIG.BUILD_TRIGGER_RANGE;
        this.playerOnSpot = onSpot;

        if (this.isBuilding && !this.built) {
            // 自动建造，不需要玩家一直站在旁边，材料已经扣完了
            const buildSpeed = 1.0 / 3.0; // 3秒建好
            this.progress = Math.min(1, this.progress + buildSpeed * dt);
            if (this.progress >= 1) {
                this.progress = 1;
                this.isBuilding = false;
                this.built = true;
                this.builtFlashTimer = 1.5; // 建成后绿色闪烁1.5秒
                this.createBuilding();
                addFloatingText(this.x, this.y - 40, `${this.name} 建成!`, '#FFD700');
                for (let i = 0; i < 15; i++) addParticle(this.x + randRange(-20,20), this.y + randRange(-20,20), '#FFD700', 1, 3);
            }
        }
    }
    createBuilding() {
        let b;
        const desc = this.desc || '';
        if (this.type === 'FURNACE') {
            b = new Building(this.x, this.y, 'FURNACE', desc);
        } else if (this.type === 'BARBECUE') {
            b = new Building(this.x, this.y, 'BARBECUE', desc);
        } else if (this.type === 'TOWER') {
            b = new Building(this.x, this.y, 'TOWER', desc);
        } else if (this.type === 'STORAGE') {
            b = new Building(this.x, this.y, 'STORAGE', desc);
            addFloatingText(this.x, this.y - 60, '仓库建成！定期产出资源', '#4CAF50');
            // 生成仓库小人
            for (let i = 0; i < 3; i++) {
                workers.push(new Worker(this.x, this.y, b));
            }
            addFloatingText(this.x, this.y - 80, '👷 工人开始采集！', '#4FC3F7');
        } else if (this.type === 'WORKBENCH') {
            b = new Building(this.x, this.y, 'WORKBENCH', desc);
            player.atk += 10;
            player.atkRange += 10;
            addFloatingText(this.x, this.y - 60, '攻击力+10 建筑效率+30%', '#FF5722');
        } else if (this.type === 'MEDIC') {
            b = new Building(this.x, this.y, 'MEDIC', desc);
            addFloatingText(this.x, this.y - 60, '医疗站建成！定期产出药剂', '#4CAF50');
        } else if (this.type === 'MAGIC_TOWER') {
            b = new Building(this.x, this.y, 'MAGIC_TOWER', desc);
            addFloatingText(this.x, this.y - 60, '魔法塔建成！范围魔法攻击', '#AA66FF');
        } else if (this.type === 'BLACKSMITH') {
            b = new Building(this.x, this.y, 'BLACKSMITH', desc);
            player.atk += 15;
            addFloatingText(this.x, this.y - 60, '攻击力+15 箭塔伤害+50%!', '#FF5722');
        } else if (this.type === 'CRYSTAL_MINE') {
            b = new Building(this.x, this.y, 'CRYSTAL_MINE', desc);
            addFloatingText(this.x, this.y - 60, '水晶矿机建成！定期产出水晶', '#AA66FF');
        } else if (this.type === 'ADV_STORAGE') {
            b = new Building(this.x, this.y, 'ADV_STORAGE', desc);
            addFloatingText(this.x, this.y - 60, '大仓库建成！产出铁矿和稀有资源', '#4CAF50');
            // 生成大仓库小人
            for (let i = 0; i < 4; i++) {
                workers.push(new Worker(this.x, this.y, b));
            }
            addFloatingText(this.x, this.y - 80, '👷 工人开始采集！', '#4FC3F7');
        } else if (this.type === 'WATCHTOWER') {
            b = new Building(this.x, this.y, 'WATCHTOWER', desc);
            addFloatingText(this.x, this.y - 60, '瞭望塔建成！超远射程+减速', '#4FC3F7');
        } else if (this.type === 'FENCE') {
            b = new Building(this.x, this.y, 'FENCE', desc);
            homeHp = Math.min(homeMaxHp, homeHp + 80);
            fenceLevel = Math.max(fenceLevel, 1); // 升级到等级1
            fenceUpgradeFlash = 2.0; // 2秒闪光
            addFloatingText(this.x, this.y - 60, '🪵 栅栏建成！家园+80HP', '#4CAF50');
            addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - CONFIG.HOME_RADIUS - 30, '⬆ 围栏升级！', '#4CFF6C');
            for(let i=0;i<10;i++) addParticle(CONFIG.HOME_X+randRange(-30,30),CONFIG.HOME_Y+randRange(-30,30),'#4CAF50',1,2);
            // 围栏升级粒子环绕效果
            for(let i=0;i<20;i++){
                const a = i/20*Math.PI*2;
                addParticle(CONFIG.HOME_X+Math.cos(a)*CONFIG.HOME_RADIUS,CONFIG.HOME_Y+Math.sin(a)*CONFIG.HOME_RADIUS,'#4CFF6C',1.5,2);
            }
        } else if (this.type === 'FENCE2') {
            b = new Building(this.x, this.y, 'FENCE2', desc);
            homeMaxHp += 100;
            homeHp = Math.min(homeMaxHp, homeHp + 150);
            fenceLevel = Math.max(fenceLevel, 2); // 升级到等级2
            fenceUpgradeFlash = 2.5; // 2.5秒闪光
            addFloatingText(this.x, this.y - 60, '🛡️ 加固栅栏！家园+150HP +100最大HP', '#FFD700');
            addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - CONFIG.HOME_RADIUS - 30, '⬆⬆ 围栏大幅强化！', '#FFD700');
            for(let i=0;i<15;i++) addParticle(CONFIG.HOME_X+randRange(-40,40),CONFIG.HOME_Y+randRange(-40,40),'#FFD700',1,3);
            // 围栏强化粒子环绕效果
            for(let i=0;i<30;i++){
                const a = i/30*Math.PI*2;
                addParticle(CONFIG.HOME_X+Math.cos(a)*CONFIG.HOME_RADIUS,CONFIG.HOME_Y+Math.sin(a)*CONFIG.HOME_RADIUS,'#FFD700',2,3);
            }
        }
        if (b) {
            this.building = b;
            buildings.push(b);
        }
    }
    draw() {
        const px = this.x - camera.x, py = (this.y - camera.y) * ISO.Y_SCALE;
        if (px < -300 || px > screenW + 300 || py < -80 || py > screenH + 80) return;

        // 建成后绿色闪烁效果
        if (this.built && this.builtFlashTimer > 0) {
            ctx.save();
            ctx.translate(px, py);
            const flashAlpha = this.builtFlashTimer / 1.5; // 渐隐
            // 绿色光环扩散
            ctx.globalAlpha = flashAlpha * 0.4;
            ctx.fillStyle = '#00FF66';
            ctx.beginPath(); ctx.arc(0, 0, 52 + (1.5 - this.builtFlashTimer) * 20, 0, Math.PI * 2); ctx.fill();
            // 绿色圆圈
            ctx.globalAlpha = flashAlpha * 0.8;
            ctx.strokeStyle = '#00FF66';
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.stroke();
            // ✓ 符号
            ctx.globalAlpha = flashAlpha;
            ctx.fillStyle = '#00FF66';
            ctx.font = 'bold 22px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('✓', 0, 8);
            ctx.restore();
            return;
        }

        if (this.built) return; // 已建造且闪烁结束，由建筑本身绘制

        ctx.save();
        ctx.translate(px, py);

        // 建造点圆圈（高亮醒目）
        const canB = this.canBuild();
        const pulseAlpha = 0.6 + Math.sin(this.pulse) * 0.2;

        // 判断圆圈颜色：建造中=黄色，可建=绿色，不够=红色
        let circleColor, circleFill, innerColor;
        const allMatsEnough = !this.isBuilding && player && Object.entries(this.cost).every(([k,v]) => (player.inventory[k]||0) >= v);
        if (this.isBuilding) {
            circleColor = '#FFD700'; // 黄色
            circleFill = 'rgba(255,215,0,0.2)';
            innerColor = '#CCAA00';
        } else {
            if (allMatsEnough) {
                circleColor = '#00FF66'; // 绿色
                circleFill = 'rgba(0,255,100,0.2)';
                innerColor = '#00CC55';
            } else {
                circleColor = '#FF4444'; // 红色
                circleFill = 'rgba(255,60,60,0.2)';
                innerColor = '#CC2222';
            }
        }

        // 外发光
        ctx.globalAlpha = pulseAlpha * 0.25;
        ctx.fillStyle = circleColor;
        ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();

        // 底座填充
        ctx.globalAlpha = pulseAlpha * 0.5;
        ctx.fillStyle = circleFill;
        ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();

        // 边框
        ctx.globalAlpha = pulseAlpha;
        ctx.strokeStyle = circleColor;
        ctx.lineWidth = 3; ctx.setLineDash([6,4]);
        ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        // 内圈实线
        ctx.globalAlpha = pulseAlpha * 0.6;
        ctx.strokeStyle = innerColor;
        ctx.lineWidth = 1.5; 
        ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();

        ctx.globalAlpha = 1;

        // 建造进度
        if (this.isBuilding) {
            // 名称标签
            ctx.font = 'bold 11px "Segoe UI",Arial';
            ctx.textAlign = 'center';
            const nameText = this.name;
            const nw = ctx.measureText(nameText).width + 12;
            const nh = 16;
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            roundRect(ctx, -nw/2, -62-nh+3, nw, nh, 4);
            ctx.fill();
            ctx.fillStyle = '#FFD700';
            ctx.fillText(nameText, 0, -62);

            // 建造进度环（黄色）
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, 34, -Math.PI/2, -Math.PI/2 + Math.PI*2*this.progress);
            ctx.stroke();

            ctx.fillStyle = '#FFD700';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(Math.floor(this.progress * 100) + '%', 0, 5);

            // 建造中提示
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            roundRect(ctx, -36, 14, 72, 18, 4);
            ctx.fill();
            ctx.fillStyle = '#FFD700';
            ctx.font = 'bold 10px "Segoe UI",Arial';
            ctx.fillText('⚒ 建造中...', 0, 27);
        } else {
            // 显示建筑图标（大一些）
            ctx.font = '28px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.icon, 0, 8);
        }

        // 资源需求提示（图标+数字，始终显示）
        if (player && !this.isBuilding) {
            const costEntries = Object.entries(this.cost);
            // 用小图标精灵替代文字
            const slotW = 40; // 每个资源槽宽度
            const totalW = costEntries.length * slotW;
            let startX = -totalW / 2;

            // ★ 建筑名称（黑底标签样式）★
            ctx.font = 'bold 11px "Segoe UI",Arial';
            ctx.textAlign = 'center';
            const nameText = this.name;
            const nw = ctx.measureText(nameText).width + 12;
            const nh = 16;
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            roundRect(ctx, -nw/2, -62-nh+3, nw, nh, 4);
            ctx.fill();
            ctx.fillStyle = allMatsEnough ? '#4CFF6C' : '#FF5555';
            ctx.fillText(nameText, 0, -62);

            // 背景条
            ctx.fillStyle = 'rgba(10,15,30,0.75)';
            roundRect(ctx, startX - 6, -52, totalW + 12, 34, 8);
            ctx.fill();
            ctx.strokeStyle = allMatsEnough ? 'rgba(76,255,108,0.4)' : 'rgba(255,60,60,0.4)';
            ctx.lineWidth = 1;
            roundRect(ctx, startX - 6, -52, totalW + 12, 34, 8);
            ctx.stroke();

            costEntries.forEach(([k, v], idx) => {
                const cx = startX + idx * slotW + slotW / 2;
                const has = player.inventory[k] || 0;
                const enough = has >= v;

                // 绘制资源图标精灵（优先用SPRITES.icons）
                const iconSprite = SPRITES.icons[k];
                if (iconSprite) {
                    ctx.drawImage(iconSprite, cx - 10, -51, 20, 20);
                } else {
                    // 回退用emoji
                    const emojiMap = {wood:'🪵',stone:'🪨',coal:'🔥',iron:'⛏️',crystal:'💎',meat:'🥩'};
                    ctx.font = '13px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillStyle = '#FFF';
                    ctx.fillText(emojiMap[k] || k, cx, -38);
                }

                // 数量数字（大号加粗，颜色明确区分够/不够）
                ctx.font = 'bold 13px "Segoe UI",Arial';
                ctx.textAlign = 'center';
                ctx.fillStyle = enough ? '#4CFF6C' : '#FF5555';
                // 数字添加描边以增加清晰度
                ctx.strokeStyle = 'rgba(0,0,0,0.6)';
                ctx.lineWidth = 2.5;
                ctx.lineJoin = 'round';
                const numStr = `${has}/${v}`;
                ctx.strokeText(numStr, cx, -23);
                ctx.fillText(numStr, cx, -23);
            });

            // 可建造时显示绿色勾号
            if (allMatsEnough) {
                ctx.fillStyle = '#4CFF6C';
                ctx.font = 'bold 14px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('✓', totalW / 2 + 12, -33);
            }
        }

        ctx.restore();
    }
}

// ======================== 玩家 ========================
class Player {
    constructor(x,y){
        this.x=x;this.y=y;this.vx=0;this.vy=0;this.radius=CONFIG.PLAYER_RADIUS;
        this.hp=CONFIG.PLAYER_HP;this.maxHp=CONFIG.PLAYER_HP;this.speed=CONFIG.PLAYER_SPEED;
        this.atk=CONFIG.PLAYER_ATK;this.atkRange=CONFIG.PLAYER_ATK_RANGE;this.atkCd=0;
        this.dir=0;this.facing='down';this.moving=false;this.atkAnim=0;
        this.inventory={wood:0,stone:0,coal:0,meat:0,cookedMeat:0,iron:0,crystal:0};
        this.warmth=100;this.maxWarmth=100;
        this.walkFrame=0;this.frameIndex=0;this.flash=0;
        this.isHome=false;
        // 卡车系统已移除，全程步行
        this.inTruck=false;
    }
    get totalItems(){return this.inventory.wood+this.inventory.stone+this.inventory.coal+this.inventory.meat+this.inventory.iron+this.inventory.crystal;}
    update(dt){
        let mx=0,my=0;
        if(input.joystick.active){const l=Math.hypot(input.joystick.dx,input.joystick.dy);if(l>5){mx=input.joystick.dx/l;my=input.joystick.dy/l;}}
        if(input.keys['KeyW']||input.keys['ArrowUp'])my-=1;
        if(input.keys['KeyS']||input.keys['ArrowDown'])my+=1;
        if(input.keys['KeyA']||input.keys['ArrowLeft'])mx-=1;
        if(input.keys['KeyD']||input.keys['ArrowRight'])mx+=1;
        const len=Math.hypot(mx,my);this.moving=len>0.1;
        if(this.moving){mx/=len;my/=len;this.dir=Math.atan2(my,mx);
            if(Math.abs(mx)>Math.abs(my))this.facing=mx>0?'right':'left';else this.facing=my>0?'down':'up';
            const spd=this.speed; // 统一移速
            this.vx=mx*spd;this.vy=my*spd;
        }else{this.vx*=0.8;this.vy*=0.8;}
        this.x+=this.vx;this.y+=this.vy;
        this.x=clamp(this.x,20,CONFIG.MAP_WIDTH-20);this.y=clamp(this.y,20,CONFIG.MAP_HEIGHT-20);
        if(this.moving){this.walkFrame+=dt*8;this.frameIndex=Math.floor(this.walkFrame)%4;}else this.frameIndex=0;
        if(this.atkCd>0)this.atkCd-=dt;if(this.atkAnim>0)this.atkAnim-=dt*5;if(this.flash>0)this.flash-=dt*4;

        // 家园判定
        this.isHome = dist(this, {x:CONFIG.HOME_X, y:CONFIG.HOME_Y}) < CONFIG.HOME_RADIUS;

        // 卡车系统已移除，全程步行模式

        // 在家时自动恢复
        if(this.isHome){
            this.warmth=Math.min(this.maxWarmth,this.warmth+dt*8);
            this.hp=Math.min(this.maxHp,this.hp+dt*3);
        }

        // 火炉附近取暖
        let nearF=false;
        for(const b of buildings){
            if(b.type==='FURNACE'&&dist(this,b)<b.warmthRange){
                nearF=true;
                this.warmth=Math.min(this.maxWarmth,this.warmth+dt*15);
                this.hp=Math.min(this.maxHp,this.hp+dt*5);
                break;
            }
        }
        if(!nearF && !this.isHome){
            const warmthRate = 2.5 * (this._warmthResist || 1);
            this.warmth-=dt*warmthRate;
            if(this.warmth<=0){this.warmth=0;this.hp-=dt*6;}
        }

        // 被动恢复（buff）
        if(this._regenRate && this._regenRate > 0){
            this.hp = Math.min(this.maxHp, this.hp + this._regenRate * dt);
        }

        // 自动吃肉
        if(this.hp<this.maxHp*0.4&&this.inventory.cookedMeat>0){
            this.inventory.cookedMeat--;this.hp=Math.min(this.maxHp,this.hp+35);
            addFloatingText(this.x,this.y-30,'+35 HP','#4caf50');
        }

        // 自动攻击（优先攻城敌人 > 守卫敌人 > 普通敌人 > 敌方城邦）
        if(this.atkCd<=0){let target=null,minD=this.atkRange+20;
            // 优先攻击攻城敌人
            for(const e of siegeEnemies){const d=dist(this,e);if(d<minD&&e.hp>0){minD=d;target=e;}}
            // 守卫敌人
            if(!target&&window._guardianEnemies){
                for(const e of window._guardianEnemies){const d=dist(this,e);if(d<minD&&e.hp>0){minD=d;target=e;}}
            }
            if(!target){
                for(const e of enemies){const d=dist(this,e);if(d<minD&&e.hp>0){minD=d;target=e;}}
            }
            // 攻击敌方城邦核心（守卫全清时）
            if(!target){
                for(const c of enemyCamps){
                    if(c.destroyed) continue;
                    const d=dist(this,c);
                    if(d<this.atkRange+30){
                        const activeD=c.defenders.filter(dd=>dd.hp>0).length;
                        if(activeD===0){target=c;minD=d;break;}
                    }
                }
            }
            if(target&&minD<this.atkRange+((target.radius||16))){this.attack(target);}
        }

        // 自动拾取资源（增大拾取范围）
        for(let i=resources.length-1;i>=0;i--){
            const r=resources[i];
            if(dist(this,r)<CONFIG.COLLECT_RANGE){
                this.collectResource(r);
                resources.splice(i,1);
                // 从矿脉列表中移除
                for(const dep of resourceDeposits){
                    const idx=dep.resources.indexOf(r);
                    if(idx>=0){dep.resources.splice(idx,1);break;}
                }
            }
        }

        // 自动拾取掉落物（增大拾取范围）
        for(let i=drops.length-1;i>=0;i--){
            const d=drops[i];
            if(dist(this,d)<CONFIG.COLLECT_RANGE){
                this.pickupDrop(d);drops.splice(i,1);
            }
        }

        // 靠近建造点自动建造（碰到就一次性扣材料开始建造）
        for(const spot of homeSpots){
            if(!spot.built && !spot.isBuilding && dist(this, spot) < CONFIG.BUILD_TRIGGER_RANGE && spot.canBuild()){
                spot.startBuild();
            }
        }
    }
    pickupDrop(d){
        if(d.type==='hotSoup'){
            const heal=30;const warm=35;
            this.hp=Math.min(this.maxHp,this.hp+heal);
            this.warmth=Math.min(this.maxWarmth,this.warmth+warm);
            addFloatingText(d.x,d.y-20,`+${heal} HP +${warm} 暖`,'#FF9800');
        }else if(d.type==='cookedMeat'){
            const heal=25;
            this.hp=Math.min(this.maxHp,this.hp+heal);
            this.inventory.cookedMeat++;
            addFloatingText(d.x,d.y-20,`+${heal} HP +1熟肉`,'#C87040');
        }else if(d.type==='healPotion'){
            const heal=60;
            this.hp=Math.min(this.maxHp,this.hp+heal);
            this.warmth=Math.min(this.maxWarmth,this.warmth+20);
            addFloatingText(d.x,d.y-20,`+${heal} HP +20暖`,'#66FF66');
        }else if(d.type==='wood'){
            this.inventory.wood++;
            addFloatingText(d.x,d.y-20,'+1 木材','#8B6914');
        }else if(d.type==='stone'){
            this.inventory.stone++;
            addFloatingText(d.x,d.y-20,'+1 石头','#808890');
        }else if(d.type==='coal'){
            this.inventory.coal++;
            addFloatingText(d.x,d.y-20,'+1 煤炭','#333');
        }else if(d.type==='iron'){
            this.inventory.iron++;
            addFloatingText(d.x,d.y-20,'+1 铁矿','#6688AA');
        }else if(d.type==='crystal'){
            this.inventory.crystal++;
            addFloatingText(d.x,d.y-20,'+1 水晶','#AA66FF');
        }
        for(let i=0;i<8;i++)addParticle(d.x,d.y,'#FFD700',1,2);
    }
    attack(t){
        this.atkCd=CONFIG.PLAYER_ATK_CD;this.atkAnim=1;this.dir=angle(this,t);
        // 暴击判定
        let dmg = this.atk;
        const crit = this._critChance && Math.random() < this._critChance;
        if(crit) dmg = Math.floor(dmg * 2);

        // 统一使用远程弹道射击（弓箭）
        playerProjectiles.push({
            x:this.x,y:this.y,
            tx:t.x,ty:t.y,
            target:t,
            dmg:dmg,
            speed:CONFIG.PLAYER_PROJECTILE_SPEED,
            t:0,
            trail:[],
            life:1,
            crit:crit
        });
        for(let i=0;i<3;i++)addParticle(this.x+Math.cos(this.dir)*12,this.y+Math.sin(this.dir)*12,crit?'#FFCC00':'#4FC3F7',1,2);
    }
    collectResource(r){
        const t=r.resType.toLowerCase();
        // 木材和石头给2个，煤炭给2个，其他给1个
        const amount = (t==='wood'||t==='stone') ? 2 : (t==='coal') ? 2 : 1;
        if(t==='wood') this.inventory.wood+=amount;
        else if(t==='stone') this.inventory.stone+=amount;
        else if(t==='coal') this.inventory.coal+=amount;
        else if(t==='iron') this.inventory.iron+=amount;
        else if(t==='crystal') this.inventory.crystal+=amount;
        addFloatingText(r.x,r.y-20,`+${amount} ${RESOURCE_TYPES[r.resType].name}`,RESOURCE_TYPES[r.resType].color);
        for(let i=0;i<6;i++)addParticle(r.x,r.y,'#FFD700',1,3);
    }
    takeDamage(d){this.hp-=d;this.flash=1;screenHitFlash=0.35;addFloatingText(this.x,this.y-30,`-${d}`,'#ff5555');addParticle(this.x,this.y,'#ff5555',4,2);if(this.hp<=0){this.hp=0;endGame();}}
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;

        // ======== 统一步行模式（全程人物）========
        // 等距阴影
        drawIsoShadow(px, py, 16, 14, 0.25);
        if(this.flash>0)ctx.globalAlpha=0.5+Math.sin(this.flash*20)*0.5;
        const di={down:0,left:1,right:2,up:3}[this.facing]||0;
        const sprite=SPRITES.player[di*4+this.frameIndex];
        // 脚底接地光效
        ctx.save();
        ctx.globalAlpha = 0.08;
        ctx.fillStyle = '#4FC3F7';
        ctx.beginPath(); ctx.ellipse(px, py + 2, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if(sprite)ctx.drawImage(sprite,px-sprite.width/2,py-sprite.height/2+4-8);
        ctx.globalAlpha=1;

        // ★ 手持武器（野外=弓，营地=锤子）★
        if(this.atkAnim<=0){
            ctx.save();
            const flipX = this.facing==='left' ? -1 : 1;
            const handX = px + flipX * 10;
            const handY = py - 6;
            if(!this.isHome){
                // 野外 - 持弓（更大更醒目）
                ctx.save();
                ctx.translate(handX, handY);
                ctx.scale(flipX, 1);
                // 弓身发光光晕
                ctx.globalAlpha=0.2;
                ctx.strokeStyle='#4FC3F7';ctx.lineWidth=6;
                ctx.beginPath();ctx.arc(6,0,16,-Math.PI*0.45,Math.PI*0.45);ctx.stroke();
                ctx.globalAlpha=1;
                // 弓身（更大）
                ctx.strokeStyle='#A07820';ctx.lineWidth=3;
                ctx.beginPath();ctx.arc(6,0,16,-Math.PI*0.45,Math.PI*0.45);ctx.stroke();
                // 弓身内侧高光
                ctx.strokeStyle='#C89830';ctx.lineWidth=1.5;
                ctx.beginPath();ctx.arc(6,0,14,-Math.PI*0.35,Math.PI*0.35);ctx.stroke();
                // 弓弦
                ctx.strokeStyle='#DDD';ctx.lineWidth=1.5;
                ctx.beginPath();
                ctx.moveTo(6+16*Math.cos(-Math.PI*0.45),16*Math.sin(-Math.PI*0.45));
                ctx.lineTo(6,0);
                ctx.lineTo(6+16*Math.cos(Math.PI*0.45),16*Math.sin(Math.PI*0.45));
                ctx.stroke();
                // 弓端装饰
                ctx.fillStyle='#4FC3F7';
                ctx.beginPath();ctx.arc(6+16*Math.cos(-Math.PI*0.45),16*Math.sin(-Math.PI*0.45),2,0,Math.PI*2);ctx.fill();
                ctx.beginPath();ctx.arc(6+16*Math.cos(Math.PI*0.45),16*Math.sin(Math.PI*0.45),2,0,Math.PI*2);ctx.fill();
                ctx.restore();
            } else {
                // 营地 - 持锤子（更大更明显+建造时挥舞动画）
                ctx.save();
                ctx.translate(handX, handY);
                ctx.scale(flipX, 1);
                // 判断是否正在建造（附近有建造中的建筑）
                let hammerSwing = 0;
                for(const spot of homeSpots){
                    if(spot.isBuilding && spot.playerOnSpot){
                        hammerSwing = Math.sin(performance.now()/100)*0.5;
                        break;
                    }
                }
                ctx.rotate(hammerSwing);
                // 锤柄（更长）
                ctx.strokeStyle='#A07820';ctx.lineWidth=3;
                ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(12,-14);ctx.stroke();
                // 锤柄高光
                ctx.strokeStyle='#C89830';ctx.lineWidth=1;
                ctx.beginPath();ctx.moveTo(1,3);ctx.lineTo(11,-13);ctx.stroke();
                // 锤头（更大）
                ctx.fillStyle='#888';
                ctx.fillRect(7,-20,12,10);
                // 锤头高光
                ctx.fillStyle='#AAA';
                ctx.fillRect(8,-19,10,4);
                // 锤头边框
                ctx.strokeStyle='#555';ctx.lineWidth=1.5;
                ctx.strokeRect(7,-20,12,10);
                // 锤头金属光泽
                ctx.fillStyle='rgba(255,255,255,0.25)';
                ctx.fillRect(9,-18,3,2);
                ctx.restore();
                // 建造时火花特效
                if(hammerSwing > 0.3){
                    for(let si=0;si<2;si++){
                        addParticle(
                            this.x + (this.facing==='left'?-1:1)*15 + randRange(-4,4),
                            this.y - 14 + randRange(-4,4),
                            Math.random()>0.5?'#FFD700':'#FF8844', 0.6, 1.5
                        );
                    }
                }
            }
            ctx.restore();
        }

        // 远程攻击动画 - 弓箭拉弓效果（更大更华丽）
        if(this.atkAnim>0){ctx.save();ctx.translate(px,py-8);ctx.rotate(this.dir);
            // 弓身发光光晕
            ctx.globalAlpha=0.25;
            ctx.strokeStyle='#4FC3F7';ctx.lineWidth=7;
            ctx.beginPath();ctx.arc(18,0,18,-Math.PI*0.42,Math.PI*0.42);ctx.stroke();
            ctx.globalAlpha=1;
            // 弓身（更大）
            ctx.strokeStyle='#A07820';ctx.lineWidth=3;
            ctx.beginPath();ctx.arc(18,0,18,-Math.PI*0.42,Math.PI*0.42);ctx.stroke();
            // 弓身内侧高光
            ctx.strokeStyle='#C89830';ctx.lineWidth=1.5;
            ctx.beginPath();ctx.arc(18,0,16,-Math.PI*0.35,Math.PI*0.35);ctx.stroke();
            const pullBack=(1-this.atkAnim)*12;
            // 弓弦
            ctx.strokeStyle='#EEE';ctx.lineWidth=1.5;
            ctx.beginPath();ctx.moveTo(18+18*Math.cos(-Math.PI*0.42),18*Math.sin(-Math.PI*0.42));
            ctx.lineTo(18-pullBack,0);ctx.lineTo(18+18*Math.cos(Math.PI*0.42),18*Math.sin(Math.PI*0.42));ctx.stroke();
            // 弓端发光点
            ctx.fillStyle='#4FC3F7';
            ctx.beginPath();ctx.arc(18+18*Math.cos(-Math.PI*0.42),18*Math.sin(-Math.PI*0.42),2.5,0,Math.PI*2);ctx.fill();
            ctx.beginPath();ctx.arc(18+18*Math.cos(Math.PI*0.42),18*Math.sin(Math.PI*0.42),2.5,0,Math.PI*2);ctx.fill();
            // 蓄力箭矢（更大+发光）
            if(this.atkAnim>0.3){
                const arrowAlpha = Math.min(1, (this.atkAnim-0.3)*2);
                ctx.globalAlpha=arrowAlpha;
                // 箭矢光晕
                ctx.fillStyle='rgba(79,195,247,0.3)';
                ctx.beginPath();ctx.arc(18-pullBack,0,8,0,Math.PI*2);ctx.fill();
                // 箭矢本体
                ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(18-pullBack,0,4,0,Math.PI*2);ctx.fill();
                // 箭矢核心白光
                ctx.fillStyle='#E0F7FA';ctx.beginPath();ctx.arc(18-pullBack,0,2,0,Math.PI*2);ctx.fill();
                ctx.globalAlpha=1;
            }
            ctx.restore();}
    }
}

// ======================== 资源 ========================
class Resource {
    constructor(x,y,type){this.x=x;this.y=y;this.resType=type;this.size=RESOURCE_TYPES[type].size;this.bobPhase=Math.random()*Math.PI*2;this.variant=randInt(0,type==='WOOD'?2:1);}
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-350||px>screenW+350||py<-80||py>screenH+80)return;
        // 等距阴影
        drawIsoShadow(px, py, this.size*0.8, this.size*0.6, 0.18);
        ctx.save();const bob=Math.sin(this.bobPhase+performance.now()/800)*1.5;ctx.translate(px,py+bob-6);
        let sp;
        if(this.resType==='WOOD'){sp=SPRITES.trees[this.variant];if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height+10);}
        else if(this.resType==='STONE'){sp=SPRITES.stones[this.variant%2];if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2);}
        else if(this.resType==='COAL'){sp=SPRITES.coal;if(sp){ctx.drawImage(sp,-sp.width/2,-sp.height/2);
            ctx.globalAlpha=0.2+Math.sin(performance.now()/300)*0.15;ctx.fillStyle='#FF6600';
            ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}}
        else if(this.resType==='IRON'){
            sp=SPRITES.iron;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2);
            else{ctx.fillStyle='#5A6A7A';ctx.beginPath();ctx.arc(0,0,10,0,Math.PI*2);ctx.fill();
            ctx.fillStyle='#8A9AAA';ctx.fillRect(-4,-4,4,3);
            ctx.fillStyle='#AABBCC';ctx.fillRect(-2,-2,2,1);}
        }
        else if(this.resType==='CRYSTAL'){
            sp=SPRITES.crystal;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2);
            else{
                ctx.globalAlpha=0.2+Math.sin(performance.now()/400)*0.15;ctx.fillStyle='#CC88FF';
                ctx.beginPath();ctx.arc(0,0,16,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
                ctx.fillStyle='#9955CC';ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(6,0);ctx.lineTo(0,10);ctx.lineTo(-6,0);ctx.closePath();ctx.fill();
                ctx.fillStyle='#CC99FF';ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(-3,0);ctx.lineTo(0,6);ctx.closePath();ctx.fill();
                ctx.fillStyle='#FFF';ctx.globalAlpha=0.6;ctx.fillRect(-1,-6,2,3);ctx.globalAlpha=1;
            }
        }
        if(player&&dist(player,this)<CONFIG.COLLECT_RANGE+10){ctx.strokeStyle='rgba(255,215,0,0.4)';ctx.lineWidth=2;ctx.setLineDash([3,3]);
            ctx.beginPath();ctx.arc(0,0,this.size+6,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}
        ctx.restore();
    }
}

// ======================== 敌人 ========================
class Enemy {
    constructor(x,y,type){
        this.x=x;this.y=y;this.radius=16;this.type=type||'orc';
        if(this.type==='wolf'){this.hp=35;this.maxHp=35;this.speed=CONFIG.ENEMY_SPEED*1.5;this.atk=6;this.radius=14;}
        else{this.hp=CONFIG.ENEMY_HP;this.maxHp=CONFIG.ENEMY_HP;this.speed=CONFIG.ENEMY_SPEED;this.atk=CONFIG.ENEMY_ATK;}
        this.dir=Math.random()*Math.PI*2;this.state='patrol';this.stateTimer=randRange(2,4);this.atkCd=0;
        this.walkFrame=0;this.frameIndex=0;this.flash=0;this.spawnX=x;this.spawnY=y;this.facingRight=true;
    }
    takeDamage(d){this.hp-=d;this.flash=1;this.state='chase';if(this.hp<=0)this.die();}
    die(){
        // 掉落资源
        let loot = this.type==='wolf' ? ['meat','meat','meat','meat','meat'] : ['wood','stone','coal'];
        if(gamePhase>=2 && Math.random()<0.3) loot.push('iron');
        loot.forEach(t => {
            if(t==='meat') player.inventory.meat++;
            else player.inventory[t]++;
            const name = t==='wood'?'木材':t==='stone'?'石头':t==='coal'?'煤炭':t==='iron'?'铁矿':'肉';
            addFloatingText(this.x+randRange(-10,10),this.y-20+randRange(-10,10),`+1 ${name}`,'#ffd700');
        });
        for(let i=0;i<12;i++)addParticle(this.x+randRange(-12,12),this.y+randRange(-12,12),'#FF4444',1,3);
    }
    update(dt){
        if(this.flash>0)this.flash-=dt*4;if(this.atkCd>0)this.atkCd-=dt;this.stateTimer-=dt;

        // 不攻击家园内的玩家（会在家园边缘巡逻）
        const dp=dist(this,player);
        const distToHome = dist(this, {x:CONFIG.HOME_X,y:CONFIG.HOME_Y});

        if(dp<CONFIG.ENEMY_DETECT_RANGE && distToHome > CONFIG.HOME_RADIUS - 30){
            this.state='chase';
        } else if(this.state==='chase' && (dp>CONFIG.ENEMY_DETECT_RANGE*1.5 || distToHome < CONFIG.HOME_RADIUS)){
            this.state='patrol';this.stateTimer=randRange(2,4);
        }

        if(this.state==='patrol'){
            if(this.stateTimer<=0){this.dir=Math.random()*Math.PI*2;this.stateTimer=randRange(2,4);}
            this.x+=Math.cos(this.dir)*this.speed*0.5;this.y+=Math.sin(this.dir)*this.speed*0.5;
            if(dist(this,{x:this.spawnX,y:this.spawnY})>250)this.dir=angle(this,{x:this.spawnX,y:this.spawnY});
            // 远离家园中心
            if(distToHome < CONFIG.HOME_RADIUS + 60){
                this.dir = angle({x:CONFIG.HOME_X,y:CONFIG.HOME_Y}, this);
            }
        } else if(this.state==='chase'){
            this.dir=angle(this,player);
            if(dp>CONFIG.ENEMY_ATK_RANGE){
                this.x+=Math.cos(this.dir)*this.speed;this.y+=Math.sin(this.dir)*this.speed;
            } else if(this.atkCd<=0){
                // 只有玩家在围栏外时才能攻击
                const playerInHome = dist(player,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y}) < CONFIG.HOME_RADIUS;
                if(!playerInHome){
                    player.takeDamage(this.atk);this.atkCd=1;
                } else {
                    this.state='patrol';this.stateTimer=randRange(2,4);
                }
            }
        }
        // ★ 围栏碰撞检测：野生怪不能穿过围栏进入营地 ★
        const fenceR = CONFIG.HOME_RADIUS - 10;
        const dh = dist(this,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y});
        if(dh < fenceR){
            const pushDir = angle({x:CONFIG.HOME_X,y:CONFIG.HOME_Y}, this);
            this.x = CONFIG.HOME_X + Math.cos(pushDir) * (fenceR + 5);
            this.y = CONFIG.HOME_Y + Math.sin(pushDir) * (fenceR + 5);
            this.state='patrol';this.stateTimer=randRange(2,4);
            this.dir = pushDir; // 面朝外
        }
        this.walkFrame+=dt*5;this.frameIndex=Math.floor(this.walkFrame)%4;this.facingRight=Math.cos(this.dir)>=0;
        this.x=clamp(this.x,30,CONFIG.MAP_WIDTH-30);this.y=clamp(this.y,30,CONFIG.MAP_HEIGHT-30);
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-60||px>screenW+60||py<-60||py>screenH+60)return;
        drawIsoShadow(px, py, 16, 12, 0.22);
        if(this.state==='chase'){ctx.save();ctx.globalAlpha=0.12;ctx.fillStyle='#FF0000';ctx.beginPath();ctx.ellipse(px,py,30,30*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();ctx.restore();}
        if(this.flash>0)ctx.globalAlpha=0.5+Math.sin(this.flash*20)*0.5;
        const sprites = this.type==='wolf'?SPRITES.wolves:SPRITES.enemies;
        const sp=sprites[this.frameIndex];
        if(sp){ctx.save();ctx.translate(px,py-8);if(!this.facingRight)ctx.scale(-1,1);ctx.drawImage(sp,-sp.width/2,-sp.height/2+4);ctx.restore();}
        ctx.globalAlpha=1;
        drawHPBar(px,py-28-8,32,this.hp,this.maxHp,'#EF5350');
        if(this.state==='chase'){ctx.fillStyle='#FF4444';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.fillText('!',px,py-36-8);}
    }
}

// ======================== 守卫敌人（精英） ========================
class GuardianEnemy {
    constructor(x,y,deposit,isElite){
        this.x=x;this.y=y;this.radius=isElite?20:16;
        this.isElite=isElite;
        this.deposit=deposit; // 所属矿脉
        this.hp=isElite?120:65;this.maxHp=this.hp;
        this.speed=isElite?0.8:CONFIG.ENEMY_SPEED;
        this.atk=isElite?15:CONFIG.ENEMY_ATK;
        this.dir=Math.random()*Math.PI*2;
        this.state='guard'; // guard / chase / return
        this.atkCd=0;
        this.walkFrame=0;this.frameIndex=0;this.flash=0;
        this.spawnX=x;this.spawnY=y;this.facingRight=true;
        this.patrolAngle=Math.random()*Math.PI*2;
        this.stateTimer=randRange(2,4);
    }
    takeDamage(d){this.hp-=d;this.flash=1;this.state='chase';if(this.hp<=0)this.die();}
    die(){
        // 精英掉落更好资源
        let loot;
        if(this.isElite){
            loot=['iron','iron','crystal','coal','coal'];
            if(Math.random()<0.5) loot.push('crystal');
        }else{
            loot=['wood','stone','coal'];
            if(this.deposit&&this.deposit.mainType){
                loot.push(this.deposit.mainType.toLowerCase());
                loot.push(this.deposit.mainType.toLowerCase());
            }
        }
        loot.forEach(t=>{
            if(t==='meat') player.inventory.meat++;
            else if(player.inventory[t]!==undefined) player.inventory[t]++;
            const name=t==='wood'?'木材':t==='stone'?'石头':t==='coal'?'煤炭':t==='iron'?'铁矿':t==='crystal'?'水晶':'资源';
            addFloatingText(this.x+randRange(-10,10),this.y-20+randRange(-10,10),`+1 ${name}`,'#ffd700');
        });
        for(let i=0;i<15;i++)addParticle(this.x+randRange(-15,15),this.y+randRange(-15,15),this.isElite?'#FFD700':'#FF4444',1,3);
        // 标记矿脉守卫减少
        if(this.deposit) this.deposit.onGuardianDied(this);
    }
    update(dt){
        if(this.flash>0)this.flash-=dt*4;
        if(this.atkCd>0)this.atkCd-=dt;
        this.stateTimer-=dt;

        const dp=dist(this,player);
        const distToDeposit=this.deposit?dist(this,{x:this.deposit.x,y:this.deposit.y}):0;
        const patrolRange=this.deposit?this.deposit.radius+30:100;

        if(this.state==='guard'){
            // 巡逻矿脉周围
            if(dp<(this.isElite?160:CONFIG.ENEMY_DETECT_RANGE)){
                this.state='chase';
            }else{
                // 绕矿脉巡逻
                this.patrolAngle+=dt*0.5;
                const pr=this.deposit?this.deposit.radius*0.6:50;
                const tx=this.deposit?this.deposit.x+Math.cos(this.patrolAngle)*pr:this.spawnX;
                const ty=this.deposit?this.deposit.y+Math.sin(this.patrolAngle)*pr:this.spawnY;
                this.dir=angle(this,{x:tx,y:ty});
                const d=dist(this,{x:tx,y:ty});
                if(d>10){
                    this.x+=Math.cos(this.dir)*this.speed*0.4;
                    this.y+=Math.sin(this.dir)*this.speed*0.4;
                }
            }
        }else if(this.state==='chase'){
            this.dir=angle(this,player);
            if(dp>CONFIG.ENEMY_ATK_RANGE){
                this.x+=Math.cos(this.dir)*this.speed;
                this.y+=Math.sin(this.dir)*this.speed;
            }else if(this.atkCd<=0){
                // 只有玩家不在围栏内才能攻击
                const playerInHome = dist(player,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y}) < CONFIG.HOME_RADIUS;
                if(!playerInHome){
                    player.takeDamage(this.atk);this.atkCd=this.isElite?0.8:1;
                } else {
                    this.state='return';
                }
            }
            // 追太远就返回
            if(dp>250&&distToDeposit>patrolRange*2){
                this.state='return';
            }
        }else if(this.state==='return'){
            this.dir=angle(this,{x:this.spawnX,y:this.spawnY});
            this.x+=Math.cos(this.dir)*this.speed*0.8;
            this.y+=Math.sin(this.dir)*this.speed*0.8;
            if(dist(this,{x:this.spawnX,y:this.spawnY})<20) this.state='guard';
            // 追击距离内再切回
            if(dp<(this.isElite?120:80)) this.state='chase';
        }

        // ★ 围栏碰撞检测：守卫/精英也不能穿过围栏 ★
        const fenceR2 = CONFIG.HOME_RADIUS - 10;
        const dh2 = dist(this,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y});
        if(dh2 < fenceR2){
            const pushDir2 = angle({x:CONFIG.HOME_X,y:CONFIG.HOME_Y}, this);
            this.x = CONFIG.HOME_X + Math.cos(pushDir2) * (fenceR2 + 5);
            this.y = CONFIG.HOME_Y + Math.sin(pushDir2) * (fenceR2 + 5);
            this.state='return';
        }

        this.walkFrame+=dt*5;this.frameIndex=Math.floor(this.walkFrame)%4;this.facingRight=Math.cos(this.dir)>=0;
        this.x=clamp(this.x,30,CONFIG.MAP_WIDTH-30);this.y=clamp(this.y,30,CONFIG.MAP_HEIGHT-30);
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-60||px>screenW+60||py<-60||py>screenH+60)return;
        // 等距阴影
        drawIsoShadow(px, py, this.isElite?20:16, this.isElite?14:10, 0.22);
        // 精英敌人有金色光环
        if(this.isElite){
            ctx.save();ctx.globalAlpha=0.15+Math.sin(performance.now()/300)*0.05;
            ctx.fillStyle='#FFD700';ctx.beginPath();ctx.ellipse(px,py-4,28,28*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();
            ctx.restore();
        }
        // 警戒光圈
        if(this.state==='guard'){
            ctx.save();ctx.globalAlpha=0.06;ctx.fillStyle=this.isElite?'#FF6600':'#FF0000';
            ctx.beginPath();ctx.ellipse(px,py,25,25*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();ctx.restore();
        }
        if(this.flash>0)ctx.globalAlpha=0.5+Math.sin(this.flash*20)*0.5;
        const sprites=this.isElite?(SPRITES.eliteEnemies||SPRITES.enemies):SPRITES.enemies;
        const sp=sprites[this.frameIndex];
        if(sp){ctx.save();ctx.translate(px,py-8);if(!this.facingRight)ctx.scale(-1,1);
            if(this.isElite){ctx.scale(1.15,1.15);} // 精英更大
            ctx.drawImage(sp,-sp.width/2,-sp.height/2+4);ctx.restore();}
        ctx.globalAlpha=1;
        // 血条
        drawHPBar(px,py-(this.isElite?34:28)-8,this.isElite?40:32,this.hp,this.maxHp,this.isElite?'#FF8800':'#EF5350');
        // 精英标记
        if(this.isElite){
            ctx.fillStyle='#FFD700';ctx.font='bold 10px Arial';ctx.textAlign='center';
            ctx.fillText('★ 精英',px,py-(this.isElite?40:34)-8);
        }
        // 追击感叹号
        if(this.state==='chase'){ctx.fillStyle='#FF4444';ctx.font='bold 16px Arial';ctx.textAlign='center';ctx.fillText('!',px,py-42-8);}
    }
}

// ======================== 资源矿脉 ========================
class ResourceDeposit {
    constructor(x,y,config,id){
        this.x=x;this.y=y;
        this.id=id;
        this.name=config.name;
        this.mainType=config.type;
        this.richness=config.richness;
        this.radius=config.radius;
        this.guardCount=config.guardCount;
        this.guardType=config.guardType;
        this.color=config.color;
        this.phase=config.phase;
        this.cleared=false; // 守卫全部消灭
        this.guardians=[]; // 守卫敌人引用
        this.resources=[]; // 该矿脉内的资源
        this.pulse=Math.random()*Math.PI*2;
        this.discovered=false; // 玩家是否发现过
        this.respawnTimer=0;
    }
    onGuardianDied(g){
        this.guardians=this.guardians.filter(e=>e!==g);
        if(this.guardians.length===0&&!this.cleared){
            this.cleared=true;
            addFloatingText(this.x,this.y-40,`${this.name} 已清除！安全采集！`,'#4CAF50');
            for(let i=0;i<20;i++) addParticle(this.x+randRange(-40,40),this.y+randRange(-40,40),'#FFD700',1,3);
        }
    }
    spawnGuardians(){
        this.guardians=[];
        for(let i=0;i<this.guardCount;i++){
            const a=i/this.guardCount*Math.PI*2;
            const gx=this.x+Math.cos(a)*this.radius*0.5;
            const gy=this.y+Math.sin(a)*this.radius*0.5;
            const isElite=this.guardType==='elite';
            const g=new GuardianEnemy(gx,gy,this,isElite);
            this.guardians.push(g);
        }
        return this.guardians;
    }
    spawnResources(){
        this.resources=[];
        for(let i=0;i<this.richness;i++){
            const a=Math.random()*Math.PI*2;
            const r=Math.random()*this.radius*0.8;
            const rx=this.x+Math.cos(a)*r;
            const ry=this.y+Math.sin(a)*r;
            let type=this.mainType;
            if(type==='MIXED'){
                type=['WOOD','STONE','COAL'][randInt(0,2)];
            }else if(type==='TREASURE'){
                type=['IRON','CRYSTAL','IRON','CRYSTAL','COAL'][randInt(0,4)];
            }
            const res=new Resource(rx,ry,type);
            this.resources.push(res);
        }
        return this.resources;
    }
    update(dt){
        this.pulse+=dt*1.5;
        // 玩家发现检测
        if(!this.discovered&&player&&dist(player,this)<300){
            this.discovered=true;
            addFloatingText(this.x,this.y-60,`发现 ${this.name}！`,this.color);
            if(!this.cleared){
                addFloatingText(this.x,this.y-40,'⚠️ 有敌人守卫！','#FF4444');
            } else if(this.guardCount===0) {
                addFloatingText(this.x,this.y-40,'✅ 安全采集区','#4CAF50');
            }
        }
        // 资源重生（树林/矿区自然再生，已清除区域再生更快）
        this.respawnTimer+=dt;
        const isNatureZone = (this.mainType==='WOOD'||this.mainType==='STONE'||this.mainType==='COAL'||this.mainType==='MIXED');
        const respawnInterval = this.cleared ? 30 : (isNatureZone ? 50 : 80); // 自然区域未清除也能再生
        const maxRes = this.cleared ? this.richness : Math.floor(this.richness * 0.7); // 未清除时上限略低
        if(this.respawnTimer>respawnInterval && this.resources.length<maxRes){
            this.respawnTimer=0;
            const a=Math.random()*Math.PI*2;
            const r=Math.random()*this.radius*0.7;
            let type=this.mainType;
            if(type==='MIXED') type=['WOOD','STONE','COAL'][randInt(0,2)];
            else if(type==='TREASURE') type=['IRON','CRYSTAL'][randInt(0,1)];
            const res=new Resource(this.x+Math.cos(a)*r,this.y+Math.sin(a)*r,type);
            this.resources.push(res);
            resources.push(res);
        }
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-this.radius-60||px>screenW+this.radius+60||py<-this.radius-60||py>screenH+this.radius+60)return;

        ctx.save();
        // 矿脉范围光圈（等距椭圆）
        const alpha=0.04+Math.sin(this.pulse)*0.02;
        ctx.globalAlpha=alpha;
        ctx.fillStyle=this.color;
        ctx.beginPath();ctx.ellipse(px,py,this.radius,this.radius*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();

        // 矿脉边界
        ctx.globalAlpha=this.cleared?0.15:0.25;
        ctx.strokeStyle=this.cleared?'#4CAF50':this.color;
        ctx.lineWidth=2;ctx.setLineDash([6,4]);
        ctx.beginPath();ctx.ellipse(px,py,this.radius,this.radius*ISO.Y_SCALE,0,0,Math.PI*2);ctx.stroke();
        ctx.setLineDash([]);

        // 未清除时显示危险指示
        if(!this.cleared&&this.discovered){
            ctx.globalAlpha=0.08+Math.sin(this.pulse*2)*0.04;
            ctx.fillStyle='#FF0000';
            ctx.beginPath();ctx.ellipse(px,py,this.radius+5,(this.radius+5)*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();
        }

        ctx.globalAlpha=1;

        // 标签
        if(this.discovered&&player&&dist(player,this)<350){
            ctx.textAlign='center';
            ctx.font='bold 12px "Segoe UI",Arial';
            ctx.fillStyle=this.cleared?'#4CAF50':'#FF8844';
            const label=this.cleared?`✅ ${this.name}`:`⚔️ ${this.name} (${this.guardians.length}守卫)`;
            ctx.fillText(label,px,py-this.radius*ISO.Y_SCALE-8);
        }

        ctx.restore();
    }
}

// ======================== 敌方城邦营地 ========================
class EnemyCamp {
    constructor(x, y, config) {
        this.x = x; this.y = y;
        this.name = config.name;
        this.color = config.color;
        this.radius = config.radius || 100;
        this.hp = config.hp || 300;
        this.maxHp = this.hp;
        this.level = config.level || 1;
        this.destroyed = false;
        this.discovered = false;
        this.pulse = Math.random() * Math.PI * 2;
        // 突袭相关
        this.raidTimer = config.raidInterval || 60; // 多久派兵来打你
        this.raidInterval = config.raidInterval || 60;
        this.raidCount = config.raidCount || 3; // 每次派几个兵
        this.raidStrength = config.raidStrength || 1; // 突袭兵力倍率
        // 防守兵力
        this.defenders = [];
        this.defenderCount = config.defenderCount || 4;
        this.defenderRespawnTimer = 0;
        this.defenderRespawnInterval = 30;
        // 奖励
        this.rewards = config.rewards || {wood:15,stone:10,coal:8};
        this.bonusReward = config.bonusReward || null; // 特殊奖励
        // 生命恢复
        this.healTimer = 0;
    }
    // 兼容GuardianEnemy的接口
    onGuardianDied(g) {
        this.defenders = this.defenders.filter(d => d !== g);
    }
    spawnDefenders() {
        this.defenders = [];
        for (let i = 0; i < this.defenderCount; i++) {
            const a = i / this.defenderCount * Math.PI * 2;
            const dx = this.x + Math.cos(a) * this.radius * 0.4;
            const dy = this.y + Math.sin(a) * this.radius * 0.4;
            const d = new CampDefender(dx, dy, this);
            this.defenders.push(d);
        }
        return this.defenders;
    }
    takeDamage(dmg) {
        if (this.destroyed) return;
        this.hp -= dmg;
        addFloatingText(this.x, this.y - 30, `-${dmg}`, '#FF4444');
        for (let i = 0; i < 3; i++) addParticle(this.x + randRange(-20, 20), this.y + randRange(-20, 20), '#FF6644', 1, 2);
        if (this.hp <= 0) {
            this.hp = 0;
            this.destroy();
        }
    }
    destroy() {
        this.destroyed = true;
        // 杀死所有守卫
        this.defenders.forEach(d => { if (d.hp > 0) d.hp = 0; });
        // 奖励全部以掉落物形式散落在营地周围，不直接加背包
        Object.entries(this.rewards).forEach(([k, v]) => {
            // 每种资源按数量生成多个掉落物，每个掉落物代表1~3单位
            let remaining = v;
            while (remaining > 0) {
                const amt = Math.min(remaining, 1); // 每个掉落物1份，散得更多更好看
                remaining -= amt;
                const angle = Math.random() * Math.PI * 2;
                const r = 25 + Math.random() * 100;
                const dx = this.x + Math.cos(angle) * r;
                const dy = this.y + Math.sin(angle) * r;
                drops.push(new Drop(dx, dy, k));
            }
        });
        // 额外爆出消耗品（热汤、烤肉、药剂）
        const bonusLoot = ['hotSoup','cookedMeat','healPotion','hotSoup','cookedMeat'];
        const bonusCount = 4 + this.level * 3;
        for (let i = 0; i < bonusCount; i++) {
            const type = bonusLoot[Math.floor(Math.random() * bonusLoot.length)];
            const angle = Math.random() * Math.PI * 2;
            const r = 30 + Math.random() * 90;
            drops.push(new Drop(this.x + Math.cos(angle) * r, this.y + Math.sin(angle) * r, type));
        }
        // 高等级营地额外掉铁矿和水晶
        if (this.level >= 2) {
            for (let i = 0; i < 5; i++) {
                const type = Math.random() < 0.5 ? 'iron' : 'crystal';
                const angle = Math.random() * Math.PI * 2;
                const r = 20 + Math.random() * 70;
                drops.push(new Drop(this.x + Math.cos(angle) * r, this.y + Math.sin(angle) * r, type));
            }
        }
        // 特殊奖励
        if (this.bonusReward) {
            this.bonusReward();
        }
        // 修复家园
        homeHp = Math.min(homeMaxHp, homeHp + 80);
        addFloatingText(this.x, this.y - 80, `🏰 ${this.name} 被摧毁！家园+80HP`, '#4CAF50');
        addFloatingText(this.x, this.y - 100, `💰 大量物资散落！快去捡！`, '#FFD700');
        // 大量粒子庆祝效果
        for (let i = 0; i < 50; i++) addParticle(this.x + randRange(-60, 60), this.y + randRange(-60, 60), '#FFD700', 1.5, 5);
        for (let i = 0; i < 40; i++) addParticle(this.x + randRange(-50, 50), this.y + randRange(-50, 50), '#FF8844', 1, 4);
        for (let i = 0; i < 30; i++) addParticle(this.x + randRange(-40, 40), this.y + randRange(-40, 40), '#4FC3F7', 1, 3);
    }
    sendRaid() {
        if (this.destroyed) return;
        const count = this.raidCount + Math.floor(siegeWave * 0.3);
        raidWarning = 6;
        raidWarningText = `⚔️ ${this.name} 派出 ${count} 名突袭兵！`;
        addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - 60, `⚠️ ${this.name} 发起突袭！`, '#FF4444');
        siegeWaveTotalEnemies += count; // 突袭兵也计入攻城总数
        for (let i = 0; i < count; i++) {
            // 从城邦方向出发
            const a = angle(this, { x: CONFIG.HOME_X, y: CONFIG.HOME_Y }) + randRange(-0.3, 0.3);
            const sx = this.x + Math.cos(a) * this.radius;
            const sy = this.y + Math.sin(a) * this.radius;
            const raider = new SiegeEnemy(sx, sy, Math.floor(siegeWave * this.raidStrength));
            raider._fromCamp = this.name;
            siegeEnemies.push(raider);
        }
    }
    update(dt) {
        if (this.destroyed) return;
        this.pulse += dt * 1.5;
        // 突袭倒计时
        this.raidTimer -= dt;
        if (this.raidTimer <= 0) {
            this.raidTimer = this.raidInterval + randRange(-5, 5);
            this.sendRaid();
        }
        // 发现检测
        if (!this.discovered && player && dist(player, this) < 350) {
            this.discovered = true;
            addFloatingText(this.x, this.y - 60, `发现敌方城邦：${this.name}！`, '#FF4444');
            addFloatingText(this.x, this.y - 40, '可以进攻摧毁！', '#FFD700');
        }
        // 玩家在营地附近时，城邦核心会闪烁提示可以攻击
        const activeDefenders = this.defenders.filter(d => d.hp > 0).length;
        // 守卫刷新
        this.defenderRespawnTimer += dt;
        if (this.defenderRespawnTimer > this.defenderRespawnInterval && activeDefenders < this.defenderCount) {
            this.defenderRespawnTimer = 0;
            const a = Math.random() * Math.PI * 2;
            const dx = this.x + Math.cos(a) * this.radius * 0.3;
            const dy = this.y + Math.sin(a) * this.radius * 0.3;
            const d = new CampDefender(dx, dy, this);
            this.defenders.push(d);
            if (window._guardianEnemies) window._guardianEnemies.push(d);
        }
        // 缓慢恢复（玩家不在附近时）
        this.healTimer += dt;
        if (this.healTimer > 10 && (!player || dist(player, this) > 300)) {
            this.healTimer = 0;
            this.hp = Math.min(this.maxHp, this.hp + 5);
        }
    }
    draw() {
        const px = this.x - camera.x, py = (this.y - camera.y) * ISO.Y_SCALE;
        if (px < -this.radius - 80 || px > screenW + this.radius + 80 || py < -this.radius - 80 || py > screenH + this.radius + 80) return;

        ctx.save();

        if (this.destroyed) {
            // 废墟
            ctx.globalAlpha = 0.4;
            ctx.fillStyle = '#555';
            ctx.beginPath(); ctx.ellipse(px, py, this.radius * 0.6, this.radius * 0.6 * ISO.Y_SCALE, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#888'; ctx.font = 'bold 14px Arial'; ctx.textAlign = 'center';
            ctx.fillText('💀 废墟', px, py + 4);
            ctx.restore();
            return;
        }

        // 营地范围 - 红色危险区（等距椭圆）
        const alpha = 0.06 + Math.sin(this.pulse) * 0.03;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.ellipse(px, py, this.radius, this.radius * ISO.Y_SCALE, 0, 0, Math.PI * 2); ctx.fill();

        // 营地边界
        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = '#FF4444';
        ctx.lineWidth = 2; ctx.setLineDash([8, 4]);
        ctx.beginPath(); ctx.ellipse(px, py, this.radius, this.radius * ISO.Y_SCALE, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        ctx.globalAlpha = 1;

        // 营地核心建筑
        // 帐篷
        ctx.fillStyle = '#6A3A2A';
        ctx.beginPath(); ctx.moveTo(px - 25, py + 15 * ISO.Y_SCALE); ctx.lineTo(px, py - 20); ctx.lineTo(px + 25, py + 15 * ISO.Y_SCALE); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#8A5A3A';
        ctx.beginPath(); ctx.moveTo(px - 20, py + 15 * ISO.Y_SCALE); ctx.lineTo(px, py - 15); ctx.lineTo(px + 5, py + 15 * ISO.Y_SCALE); ctx.closePath(); ctx.fill();
        // 入口
        ctx.fillStyle = '#3A1A0A';
        ctx.beginPath(); ctx.moveTo(px - 6, py + 15 * ISO.Y_SCALE); ctx.lineTo(px, py + 2); ctx.lineTo(px + 6, py + 15 * ISO.Y_SCALE); ctx.closePath(); ctx.fill();
        // 旗帜
        ctx.fillStyle = '#5A3A2A';
        ctx.fillRect(px + 20, py - 25, 2, 30);
        ctx.fillStyle = '#CC2222';
        ctx.fillRect(px + 22, py - 25, 12, 8);
        ctx.fillStyle = '#FF3333';
        ctx.fillRect(px + 22, py - 23, 10, 4);
        // 火堆
        const fireGlow = 0.3 + Math.sin(this.pulse * 3) * 0.15;
        ctx.fillStyle = `rgba(255,100,0,${fireGlow})`;
        ctx.beginPath(); ctx.arc(px - 15, py + 10 * ISO.Y_SCALE, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF6600';
        ctx.beginPath(); ctx.arc(px - 15, py + 8 * ISO.Y_SCALE, 3, 0, Math.PI * 2); ctx.fill();

        // 血条
        const barW = 60, barH = 6;
        const hpP = this.hp / this.maxHp;
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, px - barW / 2 - 1, py - this.radius * ISO.Y_SCALE - 16, barW + 2, barH + 2, 3); ctx.fill();
        if (hpP > 0) {
            ctx.fillStyle = hpP > 0.5 ? '#FF6644' : hpP > 0.2 ? '#FFA726' : '#EF5350';
            roundRect(ctx, px - barW / 2, py - this.radius * ISO.Y_SCALE - 15, barW * hpP, barH, 2); ctx.fill();
        }

        // 标签
        if (this.discovered && player && dist(player, this) < 400) {
            ctx.textAlign = 'center';
            ctx.font = 'bold 12px "Segoe UI",Arial';
            ctx.fillStyle = '#FF4444';
            const defCount = this.defenders.filter(d => d.hp > 0).length;
            ctx.fillText(`⚔️ ${this.name} Lv.${this.level}`, px, py - this.radius * ISO.Y_SCALE - 22);
            ctx.font = '10px Arial'; ctx.fillStyle = '#FF8866';
            ctx.fillText(`守卫: ${defCount}/${this.defenderCount} | HP: ${Math.ceil(this.hp)}/${this.maxHp}`, px, py - this.radius * ISO.Y_SCALE - 4);
        }

        // 突袭倒计时
        if (this.discovered && this.raidTimer < 15) {
            ctx.fillStyle = '#FF2222'; ctx.font = 'bold 11px Arial'; ctx.textAlign = 'center';
            const warn = `⚠️ ${Math.ceil(this.raidTimer)}s后突袭`;
            ctx.fillText(warn, px, py + this.radius * ISO.Y_SCALE + 15);
        }

        ctx.restore();
    }
}

// ======================== 城邦守卫 ========================
class CampDefender extends GuardianEnemy {
    constructor(x, y, camp) {
        // 使用camp作为deposit
        super(x, y, camp, camp.level >= 2);
        this.camp = camp;
        this.hp = camp.level >= 2 ? 80 : 50;
        this.maxHp = this.hp;
        this.atk = camp.level >= 2 ? 12 : 8;
        this.speed = 1.2;
    }
    die() {
        // 掉落少量资源
        const loot = ['wood', 'stone'];
        if (Math.random() < 0.3) loot.push('coal');
        if (this.camp.level >= 2 && Math.random() < 0.3) loot.push('iron');
        loot.forEach(t => {
            if (player.inventory[t] !== undefined) player.inventory[t]++;
            const name = t === 'wood' ? '木材' : t === 'stone' ? '石头' : t === 'coal' ? '煤炭' : t === 'iron' ? '铁矿' : t;
            addFloatingText(this.x + randRange(-10, 10), this.y - 20 + randRange(-10, 10), `+1 ${name}`, '#ffd700');
        });
        for (let i = 0; i < 12; i++) addParticle(this.x + randRange(-12, 12), this.y + randRange(-12, 12), '#FF4444', 1, 3);
        // 通知营地
        if (this.camp) {
            this.camp.defenders = this.camp.defenders.filter(d => d !== this);
        }
    }
}

// ======================== 仓库小人（自动采集表现） ========================
class Worker {
    constructor(homeX, homeY, buildingRef) {
        this.homeX = homeX; // 仓库位置
        this.homeY = homeY;
        this.building = buildingRef;
        this.x = homeX + randRange(-10, 10);
        this.y = homeY + randRange(-10, 10);
        this.radius = 6;
        this.speed = 1.2 + Math.random() * 0.3;
        this.state = 'idle'; // idle -> goOut -> collect -> goHome -> deliver -> idle
        this.stateTimer = randRange(2, 5);
        this.targetX = homeX;
        this.targetY = homeY;
        this.dir = Math.random() * Math.PI * 2;
        this.facingRight = true;
        this.walkFrame = 0;
        this.frameIndex = 0;
        this.carrying = false; // 是否携带资源
        this.carryType = ''; // 携带的资源类型
        this.bobPhase = Math.random() * Math.PI * 2; // 走路上下浮动
        this.idlePhase = Math.random() * Math.PI * 2;
        this.colorIdx = Math.floor(Math.random() * 4); // 小人颜色索引
    }
    update(dt) {
        this.stateTimer -= dt;
        this.walkFrame += dt * 5;
        this.frameIndex = Math.floor(this.walkFrame) % 4;
        this.bobPhase += dt * 6;
        this.idlePhase += dt * 2;

        if (this.state === 'idle') {
            // 在仓库附近闲逛
            this.x += Math.cos(this.idlePhase) * 0.2;
            this.y += Math.sin(this.idlePhase * 0.7) * 0.15;
            // 保持在仓库附近
            if (dist(this, {x: this.homeX, y: this.homeY}) > 25) {
                this.dir = angle(this, {x: this.homeX, y: this.homeY});
                this.x += Math.cos(this.dir) * 0.3;
                this.y += Math.sin(this.dir) * 0.3;
            }
            if (this.stateTimer <= 0) {
                // 出门采集
                this.state = 'goOut';
                // 随机选一个方向走出去，在家园范围内采集
                const outAngle = Math.random() * Math.PI * 2;
                const outDist = randRange(80, 180);
                this.targetX = this.homeX + Math.cos(outAngle) * outDist;
                this.targetY = this.homeY + Math.sin(outAngle) * outDist;
                // 限制在家园范围内
                const dx = this.targetX - CONFIG.HOME_X, dy = this.targetY - CONFIG.HOME_Y;
                const d = Math.hypot(dx, dy);
                if (d > CONFIG.HOME_RADIUS - 30) {
                    const scale = (CONFIG.HOME_RADIUS - 30) / d;
                    this.targetX = CONFIG.HOME_X + dx * scale;
                    this.targetY = CONFIG.HOME_Y + dy * scale;
                }
                this.carrying = false;
            }
        } else if (this.state === 'goOut') {
            // 走向目标采集点
            const d = dist(this, {x: this.targetX, y: this.targetY});
            if (d > 8) {
                this.dir = angle(this, {x: this.targetX, y: this.targetY});
                this.x += Math.cos(this.dir) * this.speed;
                this.y += Math.sin(this.dir) * this.speed;
                this.facingRight = Math.cos(this.dir) >= 0;
            } else {
                this.state = 'collect';
                this.stateTimer = randRange(2, 3.5); // 采集时间
            }
        } else if (this.state === 'collect') {
            // 采集动画（原地微微晃动）
            this.x += Math.sin(this.bobPhase * 2) * 0.3;
            if (this.stateTimer <= 0) {
                this.state = 'goHome';
                this.carrying = true;
                this.carryType = ['wood', 'stone', 'coal'][randInt(0, 2)];
                this.targetX = this.homeX;
                this.targetY = this.homeY;
                // 小采集粒子
                const resColor = this.carryType === 'wood' ? '#8B6914' : this.carryType === 'stone' ? '#808890' : '#333';
                for (let i = 0; i < 3; i++) addParticle(this.x, this.y - 5, resColor, 1, 1);
            }
        } else if (this.state === 'goHome') {
            // 走回仓库
            const d = dist(this, {x: this.targetX, y: this.targetY});
            if (d > 8) {
                this.dir = angle(this, {x: this.targetX, y: this.targetY});
                this.x += Math.cos(this.dir) * this.speed;
                this.y += Math.sin(this.dir) * this.speed;
                this.facingRight = Math.cos(this.dir) >= 0;
            } else {
                this.state = 'deliver';
                this.stateTimer = 0.5;
            }
        } else if (this.state === 'deliver') {
            // 卸载资源
            if (this.stateTimer <= 0) {
                this.carrying = false;
                this.state = 'idle';
                this.stateTimer = randRange(3, 6); // 休息一会再出发
            }
        }
    }
    draw() {
        const px = this.x - camera.x, py = (this.y - camera.y) * ISO.Y_SCALE;
        if (px < -60 || px > screenW + 60 || py < -60 || py > screenH + 60) return;

        const bob = this.state === 'goOut' || this.state === 'goHome' ? Math.sin(this.bobPhase) * 1.5 : 0;

        ctx.save();
        ctx.translate(px, py + bob);
        if (!this.facingRight) ctx.scale(-1, 1);

        // 小人阴影
        ctx.fillStyle = 'rgba(0,0,20,0.15)';
        ctx.beginPath(); ctx.ellipse(0, 4, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();

        // 小人身体颜色
        const bodyColors = ['#5588CC', '#CC6644', '#55AA55', '#AA55AA'];
        const bodyColor = bodyColors[this.colorIdx];

        // 小人身体（简约像素风）
        ctx.fillStyle = bodyColor;
        ctx.fillRect(-3, -8, 6, 8); // 躯干

        // 头
        ctx.fillStyle = '#FFDDB0';
        ctx.beginPath(); ctx.arc(0, -11, 3.5, 0, Math.PI * 2); ctx.fill();

        // 帽子
        ctx.fillStyle = bodyColor;
        ctx.fillRect(-3, -14.5, 6, 3);

        // 腿（走路动画）
        ctx.fillStyle = '#665544';
        if (this.state === 'goOut' || this.state === 'goHome') {
            const legPhase = Math.sin(this.walkFrame * 3);
            ctx.fillRect(-2.5, 0, 2, 3 + legPhase);
            ctx.fillRect(0.5, 0, 2, 3 - legPhase);
        } else {
            ctx.fillRect(-2.5, 0, 2, 3);
            ctx.fillRect(0.5, 0, 2, 3);
        }

        // 携带资源的包裹
        if (this.carrying) {
            const carryColor = this.carryType === 'wood' ? '#8B6914' : this.carryType === 'stone' ? '#808890' : '#333';
            ctx.fillStyle = carryColor;
            ctx.fillRect(3, -8, 4, 4);
            ctx.fillStyle = 'rgba(255,255,255,0.3)';
            ctx.fillRect(4, -7, 2, 1);
        }

        // 采集动作的工具
        if (this.state === 'collect') {
            const swing = Math.sin(this.bobPhase * 3) * 0.4;
            ctx.save();
            ctx.translate(4, -6);
            ctx.rotate(swing);
            ctx.fillStyle = '#8B6914';
            ctx.fillRect(0, -6, 1.5, 6);
            ctx.fillStyle = '#888';
            ctx.fillRect(-1, -7, 3.5, 2);
            ctx.restore();
        }

        ctx.restore();
    }
}

// ======================== 建筑 ========================
class Building {
    constructor(x,y,type,desc){
        this.x=x;this.y=y;this.type=type;this.radius=30;
        this.desc=desc||''; // 建筑效果描述
        this.warmthRange=type==='FURNACE'?80:0;
        this.firePhase=Math.random()*Math.PI*2;
        this.cookTimer=0;
        this.produceTimer=0;
        this.produceGlow=0;

        // 攻击属性
        if(type==='TOWER'){this.atkCd=0;this.atkRange=350;this.atk=25;this.laserPhase=0;this.laserTarget=null;this.laserTime=0;}
        else if(type==='MAGIC_TOWER'){this.atkCd=0;this.atkRange=380;this.atk=30;this.magicPhase=0;}
        else if(type==='WATCHTOWER'){this.atkCd=0;this.atkRange=500;this.atk=15;this.slowEffect=true;this.laserPhase=0;this.laserTarget=null;this.laserTime=0;}
        else{this.atkCd=0;this.atkRange=0;this.atk=0;}
    }
    hasWorkbenchBoost(){return buildings.some(b=>b.type==='WORKBENCH');}
    hasBlacksmithBoost(){return buildings.some(b=>b.type==='BLACKSMITH');}
    getProduceInterval(){
        const boost=this.hasWorkbenchBoost()?0.7:1.0;
        if(this.type==='FURNACE') return CONFIG.FURNACE_PRODUCE_TIME*boost;
        if(this.type==='BARBECUE') return CONFIG.BARBECUE_PRODUCE_TIME*boost;
        if(this.type==='STORAGE') return CONFIG.STORAGE_PRODUCE_TIME*boost;
        if(this.type==='MEDIC') return 25*boost;
        if(this.type==='CRYSTAL_MINE') return 35*boost;
        if(this.type==='ADV_STORAGE') return 28*boost;
        return 999;
    }
    update(dt){
        this.firePhase+=dt*5;
        if(this.produceGlow>0) this.produceGlow-=dt*2;
        if(this.type==='MAGIC_TOWER') this.magicPhase=(this.magicPhase||0)+dt*3;
        // 激光时间衰减
        if(this.laserTime>0) this.laserTime-=dt;
        if(this.type==='TOWER'||this.type==='WATCHTOWER') this.laserPhase=(this.laserPhase||0)+dt*10;

        // 激光塔攻击 - 持续照射
        if((this.type==='TOWER'||this.type==='WATCHTOWER')&&this.atkCd<=0){
            let target=null;
            for(const e of siegeEnemies){if(e.hp>0&&dist(this,e)<this.atkRange){target=e;break;}}
            if(!target&&window._guardianEnemies){for(const e of window._guardianEnemies){if(e.hp>0&&dist(this,e)<this.atkRange){target=e;break;}}}
            if(!target){for(const e of enemies){if(e.hp>0&&dist(this,e)<this.atkRange){target=e;break;}}}
            if(target){
                const baseCd=this.type==='WATCHTOWER'?1.2:0.7;
                this.atkCd=baseCd;
                let finalAtk=this.hasBlacksmithBoost()?Math.floor(this.atk*1.5):this.atk;
                if(player&&player._towerBonus) finalAtk=Math.floor(finalAtk*player._towerBonus);
                target.takeDamage(finalAtk);
                this.laserTarget={x:target.x,y:target.y};
                this.laserTime=0.4;
                towerEffects.push({
                    sx:this.x,sy:this.y-20,
                    tx:target.x,ty:target.y,
                    t:0,
                    type:this.type==='WATCHTOWER'?'iceLaser':'laser',
                    dmg:finalAtk,
                    particles:[],
                    duration:0.5
                });
                if(this.slowEffect&&target.speed){
                    const origSpeed=target.speed;
                    target.speed*=0.5;
                    setTimeout(()=>{if(target&&target.speed)target.speed=origSpeed;},2000);
                }
                for(let i=0;i<4;i++) addParticle(target.x+randRange(-8,8),target.y+randRange(-8,8),this.type==='WATCHTOWER'?'#4FC3F7':'#FF4444',1,2);
            }
        }

        // 魔法塔 - 范围攻击
        if(this.type==='MAGIC_TOWER'&&this.atkCd<=0){
            let targets=[];
            for(const e of siegeEnemies){if(e.hp>0&&dist(this,e)<this.atkRange)targets.push(e);}
            if(window._guardianEnemies){for(const e of window._guardianEnemies){if(e.hp>0&&dist(this,e)<this.atkRange)targets.push(e);}}
            for(const e of enemies){if(e.hp>0&&dist(this,e)<this.atkRange)targets.push(e);}
            if(targets.length>0){
                this.atkCd=2.0;
                const finalAtk=this.hasBlacksmithBoost()?Math.floor(this.atk*1.5):this.atk;
                // 攻击最多3个目标
                const hitTargets=targets.slice(0,3);
                hitTargets.forEach(t=>{
                    t.takeDamage(finalAtk);
                    towerEffects.push({sx:this.x,sy:this.y-20,tx:t.x,ty:t.y,t:0,type:'magic',dmg:finalAtk,particles:[]});
                });
            }
        }

        if(this.atkCd>0)this.atkCd-=dt;

        // 烧烤架：靠近时自动烤肉
        if(this.type==='BARBECUE'&&player&&dist(this,player)<50&&player.inventory.meat>0){
            this.cookTimer+=dt;if(this.cookTimer>=1.5){this.cookTimer=0;player.inventory.meat--;player.inventory.cookedMeat++;addFloatingText(this.x,this.y-30,'+1 熟肉',COLORS.meatCooked);}
        }

        // 建筑产出系统
        if(this.type==='FURNACE'||this.type==='BARBECUE'||this.type==='STORAGE'||this.type==='MEDIC'||this.type==='CRYSTAL_MINE'||this.type==='ADV_STORAGE'){
            this.produceTimer+=dt;
            const interval=this.getProduceInterval();
            if(this.produceTimer>=interval){
                this.produceTimer=0;
                this.produceGlow=1;
                this.spawnDrop();
            }
        }

        // 火焰粒子
        if((this.type==='FURNACE'||this.type==='BARBECUE')&&Math.random()<0.08)
            addParticle(this.x+randRange(-5,5),this.y-10,'#FF8800',1,1);
        // 魔法塔粒子
        if(this.type==='MAGIC_TOWER'&&Math.random()<0.06)
            addParticle(this.x+randRange(-15,15),this.y+randRange(-15,15),'#AA66FF',1,1);
    }
    spawnDrop(){
        const ox=randRange(-25,25),oy=randRange(-25,25);
        if(this.type==='FURNACE'){
            drops.push(new Drop(this.x+ox,this.y+oy,'hotSoup'));
            addFloatingText(this.x,this.y-40,'🍲 热汤','#FF9800');
        }else if(this.type==='BARBECUE'){
            drops.push(new Drop(this.x+ox,this.y+oy,'cookedMeat'));
            addFloatingText(this.x,this.y-40,'🍖 烤肉','#C87040');
        }else if(this.type==='STORAGE'){
            const types=['wood','stone','coal'];
            const t=types[randInt(0,2)];
            drops.push(new Drop(this.x+ox,this.y+oy,t));
            const names={wood:'🪵 木材',stone:'🪨 石头',coal:'⚫ 煤炭'};
            addFloatingText(this.x,this.y-40,names[t],'#FFD700');
        }else if(this.type==='MEDIC'){
            drops.push(new Drop(this.x+ox,this.y+oy,'healPotion'));
            addFloatingText(this.x,this.y-40,'💊 治疗药剂','#66FF66');
        }else if(this.type==='CRYSTAL_MINE'){
            drops.push(new Drop(this.x+ox,this.y+oy,'crystal'));
            addFloatingText(this.x,this.y-40,'💎 水晶','#AA66FF');
        }else if(this.type==='ADV_STORAGE'){
            const types=['iron','iron','crystal','wood','stone'];
            const t=types[randInt(0,types.length-1)];
            drops.push(new Drop(this.x+ox,this.y+oy,t));
            const names={iron:'⛏️ 铁矿',crystal:'💎 水晶',wood:'🪵 木材',stone:'🪨 石头'};
            addFloatingText(this.x,this.y-40,names[t]||t,'#FFD700');
        }
    }
    draw(){
        const px=this.x-camera.x,py=(this.y-camera.y)*ISO.Y_SCALE;
        if(px<-350||px>screenW+350||py<-80||py>screenH+80)return;
        ctx.save();ctx.translate(px,py);
        // 等距阴影
        ctx.fillStyle='rgba(0,0,30,0.18)';ctx.beginPath();ctx.ellipse(0,this.radius*0.3,this.radius*1.3,this.radius*0.25,0,0,Math.PI*2);ctx.fill();

        // 产出发光效果
        if(this.produceGlow>0){
            ctx.globalAlpha=this.produceGlow*0.3;
            ctx.fillStyle='#FFD700';
            ctx.beginPath();ctx.arc(0,-6,40,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=1;
        }

        // 建筑向上提升以模拟高度
        const hOff = -8; // 建筑整体上移

        if(this.type==='FURNACE'){
            const sp=SPRITES.furnace;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2+hOff);
            ctx.globalAlpha=0.1+Math.sin(this.firePhase)*0.04;
            const grd=ctx.createRadialGradient(0,-5+hOff,5,0,-5+hOff,this.warmthRange*0.6);
            grd.addColorStop(0,'rgba(255,150,50,0.5)');grd.addColorStop(1,'rgba(255,80,0,0)');
            ctx.fillStyle=grd;ctx.beginPath();ctx.arc(0,-5+hOff,this.warmthRange*0.6,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
            this.drawProduceBar();
        }else if(this.type==='BARBECUE'){
            const sp=SPRITES.barbecue;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2+hOff);
            if(player&&player.inventory.meat>0&&dist(this,player)<50){ctx.fillStyle=COLORS.meat;ctx.beginPath();ctx.arc(-4,-2+hOff,4,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(4,-2+hOff,4,0,Math.PI*2);ctx.fill();}
            this.drawProduceBar();
        }else if(this.type==='TOWER'){
            const sp=SPRITES.tower;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height+10+hOff);
            // 激光塔核心发光
            const laserGlow=0.15+Math.sin(this.laserPhase||0)*0.1;
            ctx.globalAlpha=laserGlow;ctx.fillStyle='#FF4444';
            ctx.beginPath();ctx.arc(0,-30+hOff,8,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=laserGlow*0.5;ctx.fillStyle='#FF8844';
            ctx.beginPath();ctx.arc(0,-30+hOff,14,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=1;
            // 激光束（攻击时）
            if(this.laserTime>0&&this.laserTarget){
                const lx=this.laserTarget.x-this.x;
                const ly=(this.laserTarget.y-this.y)*ISO.Y_SCALE+20;
                const alpha=Math.min(1,this.laserTime*3);
                ctx.save();
                ctx.globalAlpha=alpha*0.3;
                ctx.strokeStyle='#FF6644';ctx.lineWidth=8;
                ctx.beginPath();ctx.moveTo(0,-20+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha*0.8;
                ctx.strokeStyle='#FF2200';ctx.lineWidth=3;
                ctx.beginPath();ctx.moveTo(0,-20+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha;
                ctx.strokeStyle='#FFCCAA';ctx.lineWidth=1.5;
                ctx.beginPath();ctx.moveTo(0,-20+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha*0.6;
                ctx.fillStyle='#FF4422';ctx.beginPath();ctx.arc(lx,ly,10+Math.sin(this.laserPhase*3)*3,0,Math.PI*2);ctx.fill();
                ctx.fillStyle='#FFAA66';ctx.beginPath();ctx.arc(lx,ly,5,0,Math.PI*2);ctx.fill();
                ctx.restore();
            }
            if(player&&dist(player,this)<100){
                ctx.globalAlpha=0.06;ctx.strokeStyle='#FF4444';ctx.lineWidth=2;
                ctx.beginPath();ctx.ellipse(0,-10+hOff,this.atkRange,this.atkRange*ISO.Y_SCALE,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
            }
        }else if(this.type==='STORAGE'){
            const sp=SPRITES.storage;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2+hOff);
            this.drawProduceBar();
        }else if(this.type==='WORKBENCH'){
            const sp=SPRITES.workbench;if(sp)ctx.drawImage(sp,-sp.width/2,-sp.height/2+hOff);
            ctx.globalAlpha=0.06+Math.sin(this.firePhase*0.5)*0.03;
            ctx.fillStyle='#FF5722';
            ctx.beginPath();ctx.arc(0,hOff,50,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
        }else if(this.type==='MEDIC'){
            ctx.fillStyle='#DDD';roundRect(ctx,-20,-20+hOff,40,40,6);ctx.fill();
            ctx.fillStyle='#FF3333';ctx.fillRect(-4,-14+hOff,8,28);ctx.fillRect(-14,-4+hOff,28,8);
            ctx.globalAlpha=0.1+Math.sin(this.firePhase*0.5)*0.05;ctx.fillStyle='#66FF66';
            ctx.beginPath();ctx.arc(0,hOff,35,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
            this.drawProduceBar();
        }else if(this.type==='MAGIC_TOWER'){
            ctx.fillStyle='#5A4A7A';ctx.fillRect(-8,hOff,16,-40);
            ctx.fillStyle='#7A6A9A';ctx.fillRect(-6,-2+hOff,12,-36);
            ctx.fillStyle='#AA66FF';ctx.beginPath();ctx.arc(0,-42+hOff,10,0,Math.PI*2);ctx.fill();
            const ga=0.15+Math.sin(this.magicPhase||0)*0.1;
            ctx.globalAlpha=ga;ctx.fillStyle='#CC88FF';
            ctx.beginPath();ctx.arc(0,-42+hOff,20,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
            ctx.save();ctx.translate(0,-42+hOff);ctx.rotate((this.magicPhase||0)*0.5);
            ctx.strokeStyle='rgba(170,100,255,0.4)';ctx.lineWidth=1;
            ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.stroke();
            for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.fillStyle='#DDaaFF';ctx.fillRect(Math.cos(a)*12-1,Math.sin(a)*12-1,2,2);}
            ctx.restore();
            if(player&&dist(player,this)<120){
                ctx.globalAlpha=0.05;ctx.strokeStyle='#AA66FF';ctx.lineWidth=1;
                ctx.beginPath();ctx.ellipse(0,-10+hOff,this.atkRange,this.atkRange*ISO.Y_SCALE,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
            }
        }else if(this.type==='BLACKSMITH'){
            ctx.fillStyle='#5A4030';roundRect(ctx,-22,-18+hOff,44,36,4);ctx.fill();
            ctx.fillStyle='#7A5A40';ctx.fillRect(-18,-14+hOff,36,28);
            ctx.fillStyle='#333';ctx.fillRect(-8,4+hOff,16,10);
            ctx.fillStyle='#888';ctx.fillRect(-6,2+hOff,12,4);
            ctx.fillStyle='#FF6622';ctx.fillRect(-3,-6+hOff,6,8);
            ctx.fillStyle='#FFAA44';ctx.fillRect(-2,-4+hOff,4,5);
            ctx.globalAlpha=0.08+Math.sin(this.firePhase*0.5)*0.04;ctx.fillStyle='#FF5722';
            ctx.beginPath();ctx.arc(0,hOff,40,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
        }else if(this.type==='CRYSTAL_MINE'){
            ctx.fillStyle='#556';roundRect(ctx,-20,-16+hOff,40,32,4);ctx.fill();
            ctx.fillStyle='#667';ctx.fillRect(-16,-12+hOff,32,24);
            ctx.fillStyle='#AA66FF';ctx.beginPath();ctx.moveTo(0,-18+hOff);ctx.lineTo(5,-8+hOff);ctx.lineTo(0,hOff);ctx.lineTo(-5,-8+hOff);ctx.closePath();ctx.fill();
            ctx.fillStyle='#CC88FF';ctx.beginPath();ctx.moveTo(0,-14+hOff);ctx.lineTo(3,-8+hOff);ctx.lineTo(0,-2+hOff);ctx.closePath();ctx.fill();
            const ga2=0.1+Math.sin(this.firePhase*0.8)*0.08;
            ctx.globalAlpha=ga2;ctx.fillStyle='#AA66FF';ctx.beginPath();ctx.arc(0,-8+hOff,18,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
            this.drawProduceBar();
        }else if(this.type==='ADV_STORAGE'){
            ctx.fillStyle='#6A5040';roundRect(ctx,-26,-20+hOff,52,40,4);ctx.fill();
            ctx.fillStyle='#7A6050';ctx.fillRect(-22,-16+hOff,44,32);
            ctx.fillStyle='#3A2010';ctx.fillRect(-6,4+hOff,12,12);
            ctx.fillStyle='#C8B060';ctx.fillRect(3,8+hOff,2,3);
            ctx.fillStyle='#6090C0';ctx.fillRect(-18,-8+hOff,8,6);
            ctx.fillStyle='#6090C0';ctx.fillRect(10,-8+hOff,8,6);
            ctx.fillStyle='#FFD700';ctx.font='12px Arial';ctx.textAlign='center';ctx.fillText('📦',0,-14+hOff);
            this.drawProduceBar();
        }else if(this.type==='WATCHTOWER'){
            ctx.fillStyle='#7A8A9A';ctx.fillRect(-6,hOff,12,-50);
            ctx.fillStyle='#8A9AAA';ctx.fillRect(-4,-2+hOff,8,-46);
            ctx.fillStyle='#4A6A8A';roundRect(ctx,-14,-56+hOff,28,12,3);ctx.fill();
            ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(0,-50+hOff,6,0,Math.PI*2);ctx.fill();
            const iga=0.1+Math.sin(this.firePhase)*0.08;
            ctx.globalAlpha=iga;ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(0,-50+hOff,15,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
            // 冰蓝激光束
            if(this.laserTime>0&&this.laserTarget){
                const lx=this.laserTarget.x-this.x;
                const ly=(this.laserTarget.y-this.y)*ISO.Y_SCALE+20;
                const alpha=Math.min(1,this.laserTime*3);
                ctx.save();
                ctx.globalAlpha=alpha*0.25;
                ctx.strokeStyle='#81D4FA';ctx.lineWidth=10;
                ctx.beginPath();ctx.moveTo(0,-50+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha*0.7;
                ctx.strokeStyle='#4FC3F7';ctx.lineWidth=4;
                ctx.beginPath();ctx.moveTo(0,-50+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha;
                ctx.strokeStyle='#E0F7FA';ctx.lineWidth=1.5;
                ctx.beginPath();ctx.moveTo(0,-50+hOff);ctx.lineTo(lx,ly);ctx.stroke();
                ctx.globalAlpha=alpha*0.5;
                ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(lx,ly,12+Math.sin(this.laserPhase*3)*3,0,Math.PI*2);ctx.fill();
                ctx.fillStyle='#E0F7FA';ctx.beginPath();ctx.arc(lx,ly,5,0,Math.PI*2);ctx.fill();
                ctx.restore();
            }
            if(player&&dist(player,this)<120){
                ctx.globalAlpha=0.04;ctx.strokeStyle='#4FC3F7';ctx.lineWidth=1;
                ctx.beginPath();ctx.arc(0,-10+hOff,this.atkRange,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
            }
        }else if(this.type==='FENCE'||this.type==='FENCE2'){
            const isFence2=this.type==='FENCE2';
            const sp=SPRITES.fence;
            if(sp){
                ctx.drawImage(sp,-sp.width/2,-sp.height/2+hOff);
                if(isFence2){
                    ctx.drawImage(sp,-sp.width/2+4,-sp.height/2-4+hOff);
                }
            }
            const healGlow=0.08+Math.sin(this.firePhase*0.5)*0.04;
            ctx.globalAlpha=healGlow;
            ctx.fillStyle=isFence2?'#FFD700':'#4CAF50';
            ctx.beginPath();ctx.arc(0,hOff,25,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=1;
            ctx.fillStyle=isFence2?'#FFD700':'#4CAF50';
            ctx.font='bold 10px Arial';ctx.textAlign='center';
            ctx.fillText(isFence2?'🛡️ 加固':'🪵 栅栏',0,-22+hOff);
        }
        // ★ 统一显示建筑中文名称 ★
        const buildingNames = {
            'FURNACE':'🔥 火炉','BARBECUE':'🍖 烧烤架','TOWER':'🔴 激光塔',
            'STORAGE':'📦 仓库','WORKBENCH':'🔨 工作台','MEDIC':'💊 医疗站',
            'MAGIC_TOWER':'🔮 魔法塔','BLACKSMITH':'⚒️ 铁匠铺','CRYSTAL_MINE':'💎 水晶矿机',
            'ADV_STORAGE':'🏗️ 大仓库','WATCHTOWER':'🗼 瞭望塔'
        };
        const bName = buildingNames[this.type];
        if(bName){
            ctx.font='bold 11px "Segoe UI",Arial';ctx.textAlign='center';
            const nameY = this.type==='WATCHTOWER'?-64+hOff:this.type==='MAGIC_TOWER'?-54+hOff:this.type==='TOWER'?-44+hOff:-30+hOff;
            // 黑底背景
            const nameW = ctx.measureText(bName).width + 12;
            const nameH = 16;
            ctx.fillStyle='rgba(0,0,0,0.7)';
            roundRect(ctx, -nameW/2, nameY-nameH+3, nameW, nameH, 4);
            ctx.fill();
            ctx.fillStyle='#FFF';
            ctx.fillText(bName,0,nameY);

            // ★ 效果描述（更大的提示标签）★
            if(this.desc && player && dist(player,this)<200){
                ctx.font='bold 12px "Segoe UI",Arial';
                const descW = ctx.measureText(this.desc).width + 16;
                const descH = 20;
                const descY = nameY + 16;
                ctx.fillStyle='rgba(0,0,0,0.8)';
                roundRect(ctx, -descW/2, descY-descH+4, descW, descH, 5);
                ctx.fill();
                ctx.strokeStyle='rgba(79,195,247,0.5)';
                ctx.lineWidth=1;
                roundRect(ctx, -descW/2, descY-descH+4, descW, descH, 5);
                ctx.stroke();
                ctx.fillStyle='#4FC3F7';
                ctx.fillText(this.desc,0,descY);
            }
        }
        ctx.restore();
    }
    drawProduceBar(){
        const interval=this.getProduceInterval();
        const pct=this.produceTimer/interval;
        if(pct>0.01){
            const w=30,h=3,x=-w/2,y=this.radius*0.5+8;
            ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fillRect(x,y,w,h);
            ctx.fillStyle='#4FC3F7';ctx.fillRect(x,y,w*pct,h);
        }
    }
}

// ======================== 通用函数 ========================
function drawHPBar(x,y,w,hp,maxHp,color){
    const h=5,pct=hp/maxHp;
    ctx.fillStyle='rgba(0,0,0,0.5)';roundRect(ctx,x-w/2-1,y-1,w+2,h+2,2);ctx.fill();
    if(pct>0){ctx.fillStyle=color;roundRect(ctx,x-w/2,y,w*pct,h,1.5);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(x-w/2,y,w*pct,h/2);}
}

function addParticle(x,y,color,count,speed){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2;particles.push({x,y,vx:Math.cos(a)*speed*(0.5+Math.random()),vy:Math.sin(a)*speed*(0.5+Math.random())-1,life:1,color,size:2+Math.random()*3});}}
function addFloatingText(x,y,text,color){floatingTexts.push({x,y,text,color,life:1.5});}

function initSnowflakes(){snowflakes=[];for(let i=0;i<CONFIG.SNOW_PARTICLES;i++)snowflakes.push({x:Math.random()*screenW,y:Math.random()*screenH,size:1+Math.random()*3,speed:0.3+Math.random()*0.7,wind:0.2+Math.random()*0.3,alpha:0.3+Math.random()*0.5,wobble:Math.random()*Math.PI*2,wobbleSpd:0.5+Math.random()});}

// ======================== 地图 ========================
let mapTiles=[],mapDecor=[];
function generateMap(){
    const cols=Math.ceil(CONFIG.MAP_WIDTH/CONFIG.TILE_SIZE),rows=Math.ceil(CONFIG.MAP_HEIGHT/CONFIG.TILE_SIZE);
    const hcol=Math.floor(CONFIG.HOME_X/CONFIG.TILE_SIZE),hrow=Math.floor(CONFIG.HOME_Y/CONFIG.TILE_SIZE);
    const homeR=Math.ceil(CONFIG.HOME_RADIUS/CONFIG.TILE_SIZE)+1;
    mapTiles=[];mapDecor=[];
    for(let r=0;r<rows;r++){mapTiles[r]=[];for(let c=0;c<cols;c++){
        const dh=Math.hypot(c-hcol,r-hrow);
        if(dh<=homeR){
            mapTiles[r][c]=4; // 家园地面
        } else {
            // 更自然的地形：使用多层噪声
            const n1=Math.sin(c*0.3)*Math.cos(r*0.3)+Math.sin(c*0.1+r*0.2);
            const n2=Math.sin(c*0.15+0.5)*Math.cos(r*0.2+0.3);
            const edgeDist=Math.min(c,r,cols-c-1,rows-r-1);
            if(n1>0.8) mapTiles[r][c]=3; // 冰面
            else if(edgeDist<4) mapTiles[r][c]=5; // 边缘深雪
            else if(n2>0.6) mapTiles[r][c]=2; // 浅雪变体
            else mapTiles[r][c]=(r*cols+c)%3;
        }
        // 装饰物 - 更丰富
        if(dh>homeR+1){
            const rand=Math.random();
            if(rand<0.04){
                const dt=Math.random();
                const dtype=dt<0.3?'snowPile':dt<0.5?'deadGrass':dt<0.65?'mushroom':dt<0.8?'icicle':'snowman';
                const freq=dtype==='snowman'?0.3:(dtype==='icicle'?0.5:1); // 稀有度
                if(Math.random()<freq){
                    mapDecor.push({x:c*CONFIG.TILE_SIZE+randRange(10,CONFIG.TILE_SIZE-10),y:r*CONFIG.TILE_SIZE+randRange(10,CONFIG.TILE_SIZE-10),type:dtype,scale:randRange(0.6,1.2),alpha:randRange(0.5,0.9)});
                }
            }
        }
    }}
}

function drawMap(){
    const T = CONFIG.TILE_SIZE;
    // 扩大渲染范围（因为等距变换倾斜，需要额外列来填满屏幕边缘）
    const extraCols = 2; // 无倾斜，只需少量额外列避免边缘闪烁
    const sc = Math.max(0, Math.floor(camera.x / T) - extraCols - 2);
    const sr = Math.max(0, Math.floor(camera.y / T) - 2);
    const ec = Math.min(mapTiles[0]?.length || 0, Math.ceil((camera.x + screenW) / T) + extraCols + 3);
    const er = Math.min(mapTiles.length, Math.ceil((camera.y + screenH / ISO.Y_SCALE) / T) + 3);

    for(let r = sr; r < er; r++) for(let c = sc; c < ec; c++){
        const tileIdx = mapTiles[r]?.[c] ?? 0;
        const tile = SPRITES.ground[tileIdx];
        if(tile){
            const tx = c * T - camera.x;
            const ty = (r * T - camera.y) * ISO.Y_SCALE;
            // 绘制瓦片（XY比例1:1，正方形网格）
            ctx.drawImage(tile, tx, ty, T, T * ISO.Y_SCALE);
        }
    }

    // 装饰物
    for(const d of mapDecor){
        const dx = d.x - camera.x;
        const dy = (d.y - camera.y) * ISO.Y_SCALE;
        if(dx < -50 || dx > screenW + 50 || dy < -50 || dy > screenH + 50) continue;
        ctx.save(); ctx.globalAlpha = d.alpha; ctx.translate(dx, dy); ctx.scale(d.scale, d.scale);
        let sp;
        if(d.type === 'snowPile') sp = SPRITES.snowPile;
        else if(d.type === 'deadGrass') sp = SPRITES.deadGrass;
        else if(d.type === 'mushroom') sp = SPRITES.mushroom;
        else if(d.type === 'icicle') sp = SPRITES.icicle;
        else if(d.type === 'snowman') sp = SPRITES.snowman;
        if(sp) ctx.drawImage(sp, -sp.width / 2, -sp.height / 2);
        ctx.restore();
    }

    // 等距网格线（增强3D地面划分感）
    ctx.save();
    ctx.strokeStyle = 'rgba(180,200,220,0.06)';
    ctx.lineWidth = 0.5;
    for(let r = sr; r <= er; r++){
        const gy = (r * T - camera.y) * ISO.Y_SCALE;
        ctx.beginPath(); ctx.moveTo(sc * T - camera.x, gy); ctx.lineTo(ec * T - camera.x, gy); ctx.stroke();
    }
    for(let c = sc; c <= ec; c++){
        const gx = c * T - camera.x;
        ctx.beginPath(); ctx.moveTo(gx, (sr * T - camera.y) * ISO.Y_SCALE); ctx.lineTo(gx, (er * T - camera.y) * ISO.Y_SCALE); ctx.stroke();
    }
    ctx.restore();

    // 环境光遮蔽 - 地面暗角增加深度感
    ctx.save();
    const aoGrad = ctx.createRadialGradient(screenW/2, screenH/2, screenW*0.2, screenW/2, screenH/2, screenW*0.7);
    aoGrad.addColorStop(0, 'rgba(0,0,0,0)');
    aoGrad.addColorStop(0.7, 'rgba(0,0,0,0)');
    aoGrad.addColorStop(1, 'rgba(0,0,20,0.06)');
    ctx.fillStyle = aoGrad;
    ctx.fillRect(0, 0, screenW, screenH);
    ctx.restore();
}

// ======================== 家园绘制 ========================
function drawHome(){
    const hx=CONFIG.HOME_X-camera.x, hy=(CONFIG.HOME_Y-camera.y)*ISO.Y_SCALE;
    const isoR = CONFIG.HOME_RADIUS; // 水平半径不变

    // 家园温暖光圈（多层渐变，更丰富）
    const warmGlow=ctx.createRadialGradient(hx,hy,isoR*0.1,hx,hy,isoR);
    warmGlow.addColorStop(0,'rgba(255,210,120,0.06)');
    warmGlow.addColorStop(0.3,'rgba(255,190,100,0.04)');
    warmGlow.addColorStop(0.6,'rgba(255,170,80,0.02)');
    warmGlow.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=warmGlow;
    ctx.beginPath();ctx.ellipse(hx,hy,isoR,isoR*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();
    // 内圈暖光
    const innerGlow=ctx.createRadialGradient(hx,hy,0,hx,hy,isoR*0.5);
    innerGlow.addColorStop(0,'rgba(255,220,150,0.04)');
    innerGlow.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=innerGlow;
    ctx.beginPath();ctx.ellipse(hx,hy,isoR*0.5,isoR*0.5*ISO.Y_SCALE,0,0,Math.PI*2);ctx.fill();

    // 家园围栏（完整包围营地，无缺口）
    const fence=SPRITES.fence;
    if(fence){
        const fenceCount = fenceLevel >= 2 ? 36 : fenceLevel >= 1 ? 32 : 28; // 升级后围栏更密
        const homeP=homeHp/homeMaxHp;
        // 围栏升级闪光效果
        const isFlashing = fenceUpgradeFlash > 0;
        const flashAlpha = isFlashing ? Math.min(1, fenceUpgradeFlash) : 0;
        
        // 根据围栏等级设置颜色
        let fenceGlowColor, fenceLineColor;
        if (fenceLevel >= 2) {
            fenceGlowColor = '#FFD700'; // 金色
            fenceLineColor = homeP>0.3?'rgba(200,170,50,0.6)':'rgba(200,50,50,0.4)';
        } else if (fenceLevel >= 1) {
            fenceGlowColor = '#4CFF6C'; // 绿色
            fenceLineColor = homeP>0.3?'rgba(80,180,60,0.5)':'rgba(200,50,50,0.4)';
        } else {
            fenceGlowColor = null;
            fenceLineColor = homeP>0.3?'rgba(120,80,30,0.4)':'rgba(200,50,50,0.4)';
        }

        for(let i=0;i<fenceCount;i++){
            const a=i/fenceCount*Math.PI*2;
            const fx=hx+Math.cos(a)*(isoR-10);
            const fy=hy+Math.sin(a)*(isoR-10)*ISO.Y_SCALE;
            if(fx<-60||fx>screenW+60||fy<-60||fy>screenH+60)continue;
            ctx.save();ctx.translate(fx,fy);ctx.rotate(a+Math.PI/2);
            ctx.scale(1, ISO.Y_SCALE);
            // 围栏等级缩放（升级后稍大）
            const fScale = fenceLevel >= 2 ? 1.25 : fenceLevel >= 1 ? 1.1 : 1.0;
            ctx.scale(fScale, fScale);
            if(homeP<0.5) ctx.globalAlpha=0.7+homeP*0.6;
            ctx.drawImage(fence,-fence.width/2,-fence.height/2);
            if(homeP<0.3){
                ctx.globalAlpha=0.3;ctx.fillStyle='#FF4444';
                ctx.fillRect(-fence.width/4,-fence.height/4,fence.width/2,fence.height/2);
            }
            // 升级闪光叠加
            if(isFlashing){
                ctx.globalAlpha = flashAlpha * 0.5 * (0.7 + Math.sin(fenceUpgradeFlash*8+i)*0.3);
                ctx.fillStyle = fenceLevel >= 2 ? '#FFD700' : '#4CFF6C';
                ctx.fillRect(-fence.width/2,-fence.height/2,fence.width,fence.height);
            }
            ctx.restore();
        }
        // 围栏之间的连接线（让围栏看起来完整连贯）
        ctx.save();
        ctx.strokeStyle = fenceLineColor;
        ctx.lineWidth = fenceLevel >= 2 ? 3 : fenceLevel >= 1 ? 2.5 : 2;
        ctx.beginPath();
        for(let i=0;i<=fenceCount;i++){
            const a=i/fenceCount*Math.PI*2;
            const fx=hx+Math.cos(a)*(isoR-10);
            const fy=hy+Math.sin(a)*(isoR-10)*ISO.Y_SCALE;
            if(i===0)ctx.moveTo(fx,fy);else ctx.lineTo(fx,fy);
        }
        ctx.closePath();ctx.stroke();
        
        // 升级后的外发光环
        if(fenceLevel >= 1){
            ctx.globalAlpha = 0.15 + (isFlashing ? flashAlpha * 0.2 : 0);
            ctx.strokeStyle = fenceGlowColor;
            ctx.lineWidth = fenceLevel >= 2 ? 6 : 4;
            ctx.beginPath();
            for(let i=0;i<=fenceCount;i++){
                const a=i/fenceCount*Math.PI*2;
                const fx=hx+Math.cos(a)*(isoR-8);
                const fy=hy+Math.sin(a)*(isoR-8)*ISO.Y_SCALE;
                if(i===0)ctx.moveTo(fx,fy);else ctx.lineTo(fx,fy);
            }
            ctx.closePath();ctx.stroke();
        }
        ctx.restore();
    }


    // 家园血量条
    if(hx>-250&&hx<screenW+250&&hy>-250&&hy<screenH+250){
        const barW=120,barH=8;
        const barX=hx-barW/2,barY=hy-CONFIG.HOME_RADIUS*ISO.Y_SCALE-25;
        const homeP=homeHp/homeMaxHp;
        ctx.fillStyle='rgba(0,0,0,0.5)';roundRect(ctx,barX-1,barY-1,barW+2,barH+2,4);ctx.fill();
        if(homeP>0){
            ctx.fillStyle=homeP>0.5?'#4FC3F7':homeP>0.2?'#FFA726':'#EF5350';
            roundRect(ctx,barX,barY,barW*homeP,barH,3);ctx.fill();
            ctx.fillStyle='rgba(255,255,255,0.2)';roundRect(ctx,barX,barY,barW*homeP,barH/2,2);ctx.fill();
        }
        ctx.fillStyle='#FFF';ctx.font='bold 10px Arial';ctx.textAlign='center';
        ctx.fillText(`🏠 ${Math.ceil(homeHp)}/${homeMaxHp}`,hx,barY-4);
    }

    // 主屋
    const house=SPRITES.homeHouse;
    if(house){
        ctx.drawImage(house,hx-house.width/2,hy-40*ISO.Y_SCALE-house.height/2);
    }

    // 画建造点
    homeSpots.forEach(s=>s.draw());
}

// ======================== 生成 ========================
function spawnEntities(){
    player=new Player(CONFIG.HOME_X,CONFIG.HOME_Y+30);

    // 初始化阶段1建造点
    BUILD_SPOTS = [...BUILD_SPOTS_PHASE1];
    homeSpots = BUILD_SPOTS.map(cfg => new HomeSpot(cfg));

    // === 资源矿脉生成（替代纯随机散布） ===
    resources=[];
    resourceDeposits=[];
    let guardianEnemiesList=[];

    // === 近处小资源点（无敌人，安全采集）===
    const smallDepositPositions = [
        { cfg: DEPOSIT_CONFIGS.SMALL_WOOD,   angle: -Math.PI*0.5,  dist: 290 },
        { cfg: DEPOSIT_CONFIGS.SMALL_STONE,  angle: Math.PI*0.5,   dist: 300 },
        { cfg: DEPOSIT_CONFIGS.SMALL_COAL,   angle: 0,             dist: 280 },
        { cfg: DEPOSIT_CONFIGS.SMALL_MIXED,  angle: Math.PI,       dist: 310 },
        { cfg: DEPOSIT_CONFIGS.SMALL_WOOD,   angle: -Math.PI*0.85, dist: 320 },
        { cfg: DEPOSIT_CONFIGS.SMALL_STONE,  angle: Math.PI*0.15,  dist: 295 },
    ];

    smallDepositPositions.forEach((p,i) => {
        const dx = CONFIG.HOME_X + Math.cos(p.angle) * p.dist;
        const dy = CONFIG.HOME_Y + Math.sin(p.angle) * p.dist;
        const cx = clamp(dx, 150, CONFIG.MAP_WIDTH-150);
        const cy = clamp(dy, 150, CONFIG.MAP_HEIGHT-150);
        const dep = new ResourceDeposit(cx, cy, p.cfg, 'sdep_'+i);
        dep.cleared = true; // 无守卫，直接标记为已清除（安全区域）
        resourceDeposits.push(dep);
        const depResources = dep.spawnResources();
        resources.push(...depResources);
    });

    // === 远处大资源点（有敌人把守）===
    const bigDepositPositions = [
        { cfg: DEPOSIT_CONFIGS.WOOD_GROVE,   angle: -Math.PI*0.75, dist: 520 },
        { cfg: DEPOSIT_CONFIGS.STONE_QUARRY, angle: Math.PI*0.75,  dist: 550 },
        { cfg: DEPOSIT_CONFIGS.COAL_MINE,    angle: -Math.PI*0.25, dist: 540 },
        { cfg: DEPOSIT_CONFIGS.MIXED_CAMP,   angle: Math.PI*0.25,  dist: 500 },
    ];

    bigDepositPositions.forEach((p,i) => {
        const dx = CONFIG.HOME_X + Math.cos(p.angle) * p.dist;
        const dy = CONFIG.HOME_Y + Math.sin(p.angle) * p.dist;
        const cx = clamp(dx, 150, CONFIG.MAP_WIDTH-150);
        const cy = clamp(dy, 150, CONFIG.MAP_HEIGHT-150);
        const dep = new ResourceDeposit(cx, cy, p.cfg, 'dep_'+i);
        resourceDeposits.push(dep);
        const depResources = dep.spawnResources();
        resources.push(...depResources);
        // 只有大资源点才生成守卫
        const guards = dep.spawnGuardians();
        guardianEnemiesList.push(...guards);
    });

    // 更多散落资源（不在矿脉中的，方便初期过渡，离营地更近）
    for(let i=0;i<20;i++){
        let x,y,attempts=0;
        do{
            x=randRange(CONFIG.HOME_X-300,CONFIG.HOME_X+300);
            y=randRange(CONFIG.HOME_Y-300,CONFIG.HOME_Y+300);
            attempts++;
        }while((dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+30 || dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})>380) && attempts<50);
        resources.push(new Resource(x,y,['WOOD','STONE','WOOD','WOOD','COAL'][randInt(0,4)]));
    }

    // 普通巡逻敌人（较少，主要敌人在矿脉守卫）
    enemies=[];
    const patrolCount = Math.floor(CONFIG.ENEMY_COUNT * 0.4); // 减少普通巡逻敌人
    for(let i=0;i<patrolCount;i++){
        let x,y;
        do{
            x=randRange(100,CONFIG.MAP_WIDTH-100);
            y=randRange(100,CONFIG.MAP_HEIGHT-100);
        }while(dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+200);
        const type = Math.random()<CONFIG.WOLF_RATIO?'wolf':'orc';
        enemies.push(new Enemy(x,y,type));
    }

    buildings=[];workers=[];
    particles=[];floatingTexts=[];bullets=[];
    playerProjectiles=[];towerEffects=[];
    siegeEnemies=[];drops=[];
    homeHp=CONFIG.HOME_HP;homeMaxHp=CONFIG.HOME_HP;
    fenceLevel=0;fenceUpgradeFlash=0;
    siegeTimer=CONFIG.SIEGE_FIRST_WAVE;siegeWave=0;siegeWarning=0;_waveRewardGiven=false;
    gamePhase=1;phaseTransition=0;expandNotice='';expandNoticeTimer=0;
    dayTime=0;
    raidWarning=0;raidWarningText='';

    // === 初始化敌方城邦 ===
    enemyCamps = [];
    const campConfigs = [
        {
            name: '北方狼营', color: '#884444', radius: 100, hp: 500, level: 1,
            raidInterval: 45, raidCount: 4, raidStrength: 0.8, defenderCount: 5,
            rewards: { wood: 20, stone: 15, coal: 10 },
            bonusReward: () => { player.hp = Math.min(player.maxHp, player.hp + 60); addFloatingText(player.x, player.y - 50, '+60 HP 奖励', '#4CAF50'); },
            angle: -Math.PI / 2, dist: 850
        },
        {
            name: '东方兽人寨', color: '#886644', radius: 110, hp: 650, level: 1,
            raidInterval: 50, raidCount: 5, raidStrength: 1.0, defenderCount: 6,
            rewards: { wood: 25, stone: 20, coal: 12 },
            bonusReward: () => { homeMaxHp += 80; homeHp = Math.min(homeMaxHp, homeHp + 80); addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - 60, '家园最大HP+80!', '#FFD700'); },
            angle: Math.PI * 0.15, dist: 880
        },
        {
            name: '南方盗贼窝', color: '#666644', radius: 90, hp: 400, level: 1,
            raidInterval: 40, raidCount: 3, raidStrength: 0.7, defenderCount: 4,
            rewards: { wood: 15, stone: 12, coal: 15 },
            bonusReward: null,
            angle: Math.PI * 0.7, dist: 820
        },
    ];

    campConfigs.forEach(cfg => {
        const cx = clamp(CONFIG.HOME_X + Math.cos(cfg.angle) * cfg.dist, 150, CONFIG.MAP_WIDTH - 150);
        const cy = clamp(CONFIG.HOME_Y + Math.sin(cfg.angle) * cfg.dist, 150, CONFIG.MAP_HEIGHT - 150);
        const camp = new EnemyCamp(cx, cy, cfg);
        const defs = camp.spawnDefenders();
        guardianEnemiesList.push(...defs);
        enemyCamps.push(camp);
    });

    // 守卫敌人需要全局可访问
    window._guardianEnemies = guardianEnemiesList;
}

// ======================== UI ========================
function drawUI(){
    const barH=52;
    const tg=ctx.createLinearGradient(0,0,0,barH);
    tg.addColorStop(0,'rgba(15,18,40,0.85)');tg.addColorStop(1,'rgba(15,18,40,0.65)');
    ctx.fillStyle=tg;ctx.fillRect(0,0,screenW,barH);
    ctx.fillStyle='rgba(79,195,247,0.25)';ctx.fillRect(0,barH-1,screenW,1);

    // 游戏标题/状态
    ctx.save();ctx.textAlign='center';ctx.font='bold 16px "Segoe UI",Arial';
    ctx.fillStyle='#E8F0FF';
    const statusText = player.isHome ? '🏠 家园' : '❄️ 探索中';
    ctx.fillText(statusText, screenW/2, 22);

    // 已建造数量 + 阶段
    const builtCount = homeSpots.filter(s=>s.built).length;
    const phaseLabel = gamePhase===1?'第一阶段':'第二阶段';
    ctx.font='12px "Segoe UI",Arial';ctx.fillStyle='#8899cc';
    ctx.fillText(`${phaseLabel} · 建设 ${builtCount}/${homeSpots.length}`, screenW/2, 40);
    ctx.restore();

    // HP
    const hpW=110,hpX=14,hpY=14,hpP=player.hp/player.maxHp;
    ctx.fillStyle='rgba(255,255,255,0.08)';roundRect(ctx,hpX,hpY,hpW,10,5);ctx.fill();
    if(hpP>0){ctx.fillStyle=hpP>0.5?'#66BB6A':hpP>0.2?'#FFA726':'#EF5350';roundRect(ctx,hpX,hpY,hpW*hpP,10,5);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.2)';roundRect(ctx,hpX+1,hpY+1,hpW*hpP-2,4,3);ctx.fill();}
    ctx.fillStyle='#FFF';ctx.font='10px Arial';ctx.textAlign='left';ctx.fillText(`❤ ${Math.ceil(player.hp)}`,hpX+hpW+6,hpY+9);

    // 温暖度
    const wW=100,wX=hpX,wY=hpY+16,wP=player.warmth/player.maxWarmth;
    ctx.fillStyle='rgba(255,255,255,0.08)';roundRect(ctx,wX,wY,wW,8,4);ctx.fill();
    if(wP>0){ctx.fillStyle=wP>0.5?'#FF9800':wP>0.2?'#FFCC00':'#42A5F5';roundRect(ctx,wX,wY,wW*wP,8,4);ctx.fill();}
    ctx.fillStyle='#FFF';ctx.font='9px Arial';ctx.textAlign='left';ctx.fillText(`🌡️ ${Math.ceil(player.warmth)}`,wX+wW+4,wY+7);

    // 家园血量条（右上角）
    const homeBarW=130,homeBarX=screenW-homeBarW-60,homeBarY=14;
    const homeP=homeHp/homeMaxHp;
    ctx.fillStyle='rgba(255,255,255,0.08)';roundRect(ctx,homeBarX,homeBarY,homeBarW,12,6);ctx.fill();
    if(homeP>0){
        ctx.fillStyle=homeP>0.5?'#4FC3F7':homeP>0.2?'#FFA726':'#EF5350';
        roundRect(ctx,homeBarX,homeBarY,homeBarW*homeP,12,6);ctx.fill();
        ctx.fillStyle='rgba(255,255,255,0.2)';roundRect(ctx,homeBarX+1,homeBarY+1,homeBarW*homeP-2,5,4);ctx.fill();
    }
    ctx.fillStyle='#FFF';ctx.font='bold 10px Arial';ctx.textAlign='right';
    ctx.fillText(`🏠 ${Math.ceil(homeHp)}/${homeMaxHp}`,homeBarX-4,homeBarY+10);

    // 攻城波次倒计时
    const siegeCountdown=Math.max(0,Math.ceil(siegeTimer));
    ctx.font='10px "Segoe UI",Arial';ctx.fillStyle='#8899cc';ctx.textAlign='right';
    ctx.fillText(`下波攻城: ${siegeCountdown}s  波次: ${siegeWave}`,screenW-14,homeBarY+28);

    // 攻城敌人计数
    if(siegeEnemies.length>0){
        ctx.fillStyle='#FF4444';ctx.font='bold 11px Arial';
        ctx.fillText(`⚔️ 攻城怪: ${siegeEnemies.length}`,screenW-14,homeBarY+44);
    }

    // ★ 攻城进度条（顶部中央，敌人存活时显示）★
    if(siegeEnemies.length>0 || (siegeWaveTotalEnemies>0 && siegeWaveKilledEnemies<siegeWaveTotalEnemies && siegeWave>0)){
        const spBarW=Math.min(360,screenW*0.5);
        const spBarH=18;
        const spBarX=(screenW-spBarW)/2;
        const spBarY=120;
        const aliveCount=siegeEnemies.filter(e=>e.hp>0).length;
        const totalCount=Math.max(siegeWaveTotalEnemies,aliveCount+siegeWaveKilledEnemies);
        const killRatio=totalCount>0?siegeWaveKilledEnemies/totalCount:0;

        // 背景
        ctx.fillStyle='rgba(0,0,0,0.7)';
        roundRect(ctx,spBarX-4,spBarY-4,spBarW+8,spBarH+8,8);ctx.fill();
        ctx.strokeStyle='rgba(255,60,60,0.6)';ctx.lineWidth=1;
        roundRect(ctx,spBarX-4,spBarY-4,spBarW+8,spBarH+8,8);ctx.stroke();

        // 进度条底
        ctx.fillStyle='rgba(100,30,30,0.6)';
        roundRect(ctx,spBarX,spBarY,spBarW,spBarH,4);ctx.fill();

        // 击杀进度（绿色渐变）
        if(killRatio>0){
            const grd=ctx.createLinearGradient(spBarX,spBarY,spBarX+spBarW*killRatio,spBarY);
            grd.addColorStop(0,'#66BB6A');grd.addColorStop(1,'#4CAF50');
            ctx.fillStyle=grd;
            roundRect(ctx,spBarX,spBarY,spBarW*killRatio,spBarH,4);ctx.fill();
            // 高光
            ctx.fillStyle='rgba(255,255,255,0.2)';
            roundRect(ctx,spBarX,spBarY,spBarW*killRatio,spBarH/2,3);ctx.fill();
        }

        // 波次标签（左侧）
        ctx.fillStyle='#FF6644';ctx.font='bold 12px "Segoe UI",Arial';ctx.textAlign='left';
        ctx.fillText(`⚔ 第${siegeWave}波`,spBarX-4,spBarY-8);

        // 击杀数文字（进度条中央）
        ctx.fillStyle='#FFF';ctx.font='bold 12px "Segoe UI",Arial';ctx.textAlign='center';
        ctx.fillText(`${siegeWaveKilledEnemies} / ${totalCount} 击杀`,spBarX+spBarW/2,spBarY+13);

        // 剩余敌人（右侧）
        ctx.fillStyle='#FF8866';ctx.font='bold 11px "Segoe UI",Arial';ctx.textAlign='right';
        ctx.fillText(`剩余: ${aliveCount}`,spBarX+spBarW+4,spBarY-8);
    }

    // 攻城预警
    if(siegeWarning>0){
        ctx.save();
        ctx.textAlign='center';
        const warnAlpha=0.5+Math.sin(performance.now()/200)*0.5;
        ctx.globalAlpha=warnAlpha;
        ctx.fillStyle='#FF2222';ctx.font='bold 22px "Segoe UI",Arial';
        ctx.fillText(`⚠️ 敌人将在 ${Math.ceil(siegeWarning)}秒 后攻城！`,screenW/2,screenH*0.2);
        ctx.globalAlpha=1;
        ctx.restore();
    }

    // 敌方城邦突袭预警
    if(raidWarning>0){
        ctx.save();
        ctx.textAlign='center';
        const raidAlpha=0.5+Math.sin(performance.now()/250)*0.5;
        ctx.globalAlpha=raidAlpha;
        ctx.fillStyle='#FF6600';ctx.font='bold 18px "Segoe UI",Arial';
        ctx.fillText(raidWarningText,screenW/2,screenH*0.25);
        ctx.globalAlpha=1;
        ctx.restore();
    }

    // 敌方城邦状态提示
    const activeCamps=enemyCamps.filter(c=>!c.destroyed);
    if(activeCamps.length>0){
        ctx.font='10px "Segoe UI",Arial';ctx.fillStyle='#cc8866';ctx.textAlign='right';
        ctx.fillText(`敌方城邦: ${activeCamps.length} 存活`,screenW-14,screenH-80);
    }

    // 物品栏（移至屏幕顶部，紧贴状态栏下方）
    const invY=54,invW=Math.min(screenW-20,420),invX=(screenW-invW)/2;
    const ig=ctx.createLinearGradient(invX,invY,invX,invY+58);ig.addColorStop(0,'rgba(15,18,40,0.8)');ig.addColorStop(1,'rgba(15,18,40,0.9)');
    ctx.fillStyle=ig;roundRect(ctx,invX,invY,invW,58,14);ctx.fill();
    ctx.strokeStyle='rgba(79,195,247,0.2)';ctx.lineWidth=1;roundRect(ctx,invX,invY,invW,58,14);ctx.stroke();

    let ik,iv;
    if(gamePhase>=2){
        ik=['wood','stone','coal','iron','crystal','meat','cookedMeat'];
        iv=[player.inventory.wood,player.inventory.stone,player.inventory.coal,player.inventory.iron,player.inventory.crystal,player.inventory.meat,player.inventory.cookedMeat];
    }else{
        ik=['wood','stone','coal','meat','cookedMeat'];
        iv=[player.inventory.wood,player.inventory.stone,player.inventory.coal,player.inventory.meat,player.inventory.cookedMeat];
    }
    const iw=invW/ik.length;ctx.textAlign='center';
    const resNames={wood:'木材',stone:'石头',coal:'煤炭',iron:'铁矿',crystal:'水晶',meat:'生肉',cookedMeat:'熟肉'};
    ik.forEach((k,i)=>{const ix=invX+iw*i+iw/2;const ic=SPRITES.icons[k];if(ic)ctx.drawImage(ic,ix-14,invY+2,24,24);
        else{
            ctx.font='16px Arial';ctx.textAlign='center';
            if(k==='iron')ctx.fillText('⛏️',ix,invY+18);
            else if(k==='crystal')ctx.fillText('💎',ix,invY+18);
        }
        ctx.font='bold 13px "Segoe UI",Arial';ctx.fillStyle=iv[i]>0?'#FFF':'rgba(255,255,255,0.3)';ctx.textAlign='center';ctx.fillText(iv[i],ix,invY+40);
        ctx.font='8px "Segoe UI",Arial';ctx.fillStyle='rgba(255,255,255,0.5)';ctx.fillText(resNames[k]||k,ix,invY+50);});

    // ★ 资源足够建造某建筑时的提示 ★
    {
        const buildableSpots = homeSpots.filter(s => !s.built && !s.isBuilding);
        let canBuildNames = [];
        for(const s of buildableSpots){
            let allEnough = true;
            for(const [k,v] of Object.entries(s.cost)){
                if((player.inventory[k]||0) < v){ allEnough = false; break; }
            }
            if(allEnough) canBuildNames.push(s.name);
        }
        if(canBuildNames.length > 0){
            const tipText = '✅ 可建造: ' + canBuildNames.join('、');
            ctx.save();
            ctx.font='bold 11px "Segoe UI",Arial';ctx.textAlign='center';
            const tw = ctx.measureText(tipText).width + 20;
            const tipX = screenW/2 - tw/2;
            const tipY = invY + 60;
            // 绿色提示背景
            ctx.fillStyle='rgba(40,120,40,0.85)';
            roundRect(ctx, tipX, tipY, tw, 22, 6); ctx.fill();
            ctx.strokeStyle='rgba(76,255,108,0.6)';ctx.lineWidth=1;
            roundRect(ctx, tipX, tipY, tw, 22, 6); ctx.stroke();
            ctx.fillStyle='#4CFF6C';
            ctx.fillText(tipText, screenW/2, tipY + 15);
            ctx.restore();
        }
    }

    if(screenW<800||'ontouchstart'in window)drawJoystick();
    drawMinimap();

    // 家园方向指示（不在家时）
    if(!player.isHome){
        const ha=angle(player,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y});
        const hd=dist(player,{x:CONFIG.HOME_X,y:CONFIG.HOME_Y});
        const indR=60;
        const indX=screenW/2+Math.cos(ha)*indR;
        const indY=screenH/2+Math.sin(ha)*indR;
        ctx.save();ctx.globalAlpha=0.7;
        ctx.fillStyle='#4FC3F7';ctx.font='16px Arial';ctx.textAlign='center';
        ctx.fillText('🏠',indX,indY);
        ctx.font='10px Arial';ctx.fillStyle='#8cf';
        ctx.fillText(Math.floor(hd)+'m',indX,indY+14);
        ctx.restore();
    }

    // 敌方城邦方向指示（已发现且未摧毁）
    enemyCamps.forEach(c=>{
        if(!c.discovered||c.destroyed) return;
        const cd=dist(player,c);
        if(cd>250){ // 距离较远时才显示方向
            const ca=angle(player,c);
            const indR2=Math.min(80,screenH*0.08);
            const ix=screenW/2+Math.cos(ca)*indR2;
            const iy=screenH/2+Math.sin(ca)*indR2;
            ctx.save();ctx.globalAlpha=0.5;
            ctx.fillStyle='#FF4444';ctx.font='12px Arial';ctx.textAlign='center';
            ctx.fillText('⚔️',ix,iy);
            ctx.font='8px Arial';ctx.fillStyle='#FF8866';
            ctx.fillText(Math.floor(cd)+'m',ix,iy+12);
            ctx.restore();
        }
    });
}

function drawJoystick(){
    const jx=80,jy=screenH-140,jr=CONFIG.JOYSTICK_RADIUS;
    ctx.fillStyle='rgba(255,255,255,0.06)';ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(jx,jy,jr,0,Math.PI*2);ctx.fill();ctx.stroke();
    [[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{ctx.fillStyle='rgba(255,255,255,0.08)';ctx.beginPath();ctx.arc(jx+dx*(jr-10),jy+dy*(jr-10),4,0,Math.PI*2);ctx.fill();});
    let kx=jx,ky=jy;if(input.joystick.active){kx=jx+input.joystick.dx;ky=jy+input.joystick.dy;}
    const kg=ctx.createRadialGradient(kx,ky,0,kx,ky,CONFIG.JOYSTICK_KNOB);
    kg.addColorStop(0,'rgba(79,195,247,0.6)');kg.addColorStop(1,'rgba(79,195,247,0.2)');
    ctx.fillStyle=kg;ctx.beginPath();ctx.arc(kx,ky,CONFIG.JOYSTICK_KNOB,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(79,195,247,0.8)';ctx.lineWidth=2;ctx.stroke();
}

function drawMinimap(){
    const ms=110,mx=screenW-ms-12,my=screenH-ms-70;
    const mapDiag=Math.max(CONFIG.MAP_WIDTH,CONFIG.MAP_HEIGHT);
    const sc=ms/mapDiag;
    ctx.fillStyle='rgba(10,12,30,0.65)';roundRect(ctx,mx,my,ms,ms,6);ctx.fill();
    ctx.strokeStyle='rgba(79,195,247,0.3)';ctx.lineWidth=1;roundRect(ctx,mx,my,ms,ms,6);ctx.stroke();

    // 家园区域
    ctx.fillStyle='rgba(200,180,140,0.3)';
    ctx.beginPath();ctx.arc(mx+CONFIG.HOME_X*sc,my+CONFIG.HOME_Y*sc,CONFIG.HOME_RADIUS*sc,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(139,105,20,0.5)';ctx.lineWidth=1;ctx.stroke();

    // 矿脉区域
    resourceDeposits.forEach(d=>{
        if(d.discovered){
            ctx.fillStyle=d.cleared?'rgba(76,175,80,0.2)':'rgba(255,100,50,0.2)';
            ctx.beginPath();ctx.arc(mx+d.x*sc,my+d.y*sc,d.radius*sc,0,Math.PI*2);ctx.fill();
            ctx.strokeStyle=d.cleared?'rgba(76,175,80,0.5)':'rgba(255,100,50,0.5)';ctx.lineWidth=1;ctx.stroke();
        }
    });

    // 敌方城邦
    enemyCamps.forEach(c=>{
        if(c.discovered){
            ctx.fillStyle=c.destroyed?'rgba(100,100,100,0.2)':'rgba(255,50,50,0.3)';
            ctx.beginPath();ctx.arc(mx+c.x*sc,my+c.y*sc,c.radius*sc,0,Math.PI*2);ctx.fill();
            ctx.strokeStyle=c.destroyed?'rgba(100,100,100,0.5)':'rgba(255,50,50,0.7)';ctx.lineWidth=1.5;ctx.stroke();
            // 名称标签
            if(!c.destroyed){
                ctx.fillStyle='#FF4444';ctx.font='bold 6px Arial';ctx.textAlign='center';
                ctx.fillText('⚔',mx+c.x*sc,my+c.y*sc+3);
            }
        }
    });

    resources.forEach(r=>{ctx.fillStyle=RESOURCE_TYPES[r.resType].color;ctx.fillRect(mx+r.x*sc-1,my+r.y*sc-1,2,2);});
    buildings.forEach(b=>{ctx.fillStyle='#FFD700';ctx.fillRect(mx+b.x*sc-2,my+b.y*sc-2,4,4);});
    enemies.forEach(e=>{if(e.hp>0){ctx.fillStyle='#FF5555';ctx.fillRect(mx+e.x*sc-1.5,my+e.y*sc-1.5,3,3);}});
    // 守卫敌人
    if(window._guardianEnemies) window._guardianEnemies.forEach(e=>{if(e.hp>0){ctx.fillStyle=e.isElite?'#FF8800':'#FF6644';ctx.fillRect(mx+e.x*sc-2,my+e.y*sc-2,4,4);}});
    siegeEnemies.forEach(e=>{if(e.hp>0){ctx.fillStyle='#FF0000';ctx.fillRect(mx+e.x*sc-2,my+e.y*sc-2,4,4);}});
    drops.forEach(d=>{ctx.fillStyle='#FFAA00';ctx.fillRect(mx+d.x*sc-1,my+d.y*sc-1,2,2);});
    ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(mx+player.x*sc,my+player.y*sc,3,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.3)';ctx.lineWidth=1;ctx.strokeRect(mx+camera.x*sc,my+camera.y*sc,screenW*sc,(screenH/ISO.Y_SCALE)*sc);
}

function drawGameOver(){
    ctx.fillStyle='rgba(10,12,30,0.85)';ctx.fillRect(0,0,screenW,screenH);
    ctx.textAlign='center';

    const isHomeDestroyed = homeHp<=0;
    ctx.fillStyle='#e0e0ff';ctx.font='bold 32px "Segoe UI",Arial';
    ctx.fillText(isHomeDestroyed?'🏚️ 家园被摧毁...':'❄️ 你倒下了...',screenW/2,screenH/2-80);

    const builtCount = homeSpots.filter(s=>s.built).length;
    ctx.font='18px "Segoe UI",Arial';ctx.fillStyle='#8899cc';
    ctx.fillText(`家园建设进度: ${builtCount}/${homeSpots.length} (阶段${gamePhase})`,screenW/2,screenH/2-30);

    ctx.font='14px "Segoe UI",Arial';ctx.fillStyle='#667';
    const campsDestroyed=enemyCamps.filter(c=>c.destroyed).length;
    ctx.fillText(`生存时间: ${Math.floor(dayTime/60)}分${Math.floor(dayTime%60)}秒  |  抵御 ${siegeWave} 波攻城  |  摧毁 ${campsDestroyed} 城邦`,screenW/2,screenH/2+5);

    ctx.fillStyle='rgba(79,195,247,0.3)';ctx.strokeStyle='rgba(79,195,247,0.6)';ctx.lineWidth=2;
    roundRect(ctx,screenW/2-80,screenH/2+30,160,45,22);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 18px "Segoe UI",Arial';ctx.fillText('重新开始',screenW/2,screenH/2+58);
}

// 胜利画面
function drawVictory(){
    ctx.fillStyle='rgba(10,20,40,0.85)';ctx.fillRect(0,0,screenW,screenH);
    ctx.textAlign='center';

    ctx.fillStyle='#FFD700';ctx.font='bold 36px "Segoe UI",Arial';
    ctx.shadowColor='rgba(255,215,0,0.5)';ctx.shadowBlur=20;
    ctx.fillText('🏰 终极家园建成！',screenW/2,screenH/2-60);
    ctx.shadowBlur=0;

    ctx.font='18px "Segoe UI",Arial';ctx.fillStyle='#e0e0ff';
    ctx.fillText('两个阶段全部完成，你建造了完美的冰雪家园！',screenW/2,screenH/2-10);

    ctx.font='14px "Segoe UI",Arial';ctx.fillStyle='#8899cc';
    ctx.fillText(`用时: ${Math.floor(dayTime/60)}分${Math.floor(dayTime%60)}秒 | 抵御 ${siegeWave} 波攻城 | 摧毁 ${enemyCamps.filter(c=>c.destroyed).length} 城邦`,screenW/2,screenH/2+20);

    const builtCount = homeSpots.filter(s=>s.built).length;
    ctx.fillText(`建筑: ${builtCount}/${homeSpots.length} | 阶段2已解锁`,screenW/2,screenH/2+40);

    ctx.fillStyle='rgba(79,195,247,0.3)';ctx.strokeStyle='rgba(79,195,247,0.6)';ctx.lineWidth=2;
    roundRect(ctx,screenW/2-80,screenH/2+60,160,45,22);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 18px "Segoe UI",Arial';ctx.fillText('再来一次',screenW/2,screenH/2+88);
}

// ======================== 游戏循环 ========================
let lastTime=0;
function gameLoop(time){
    requestAnimationFrame(gameLoop);
    const dt=Math.min((time-lastTime)/1000,0.05);lastTime=time;
    if(gameState!=='playing'&&gameState!=='over'&&gameState!=='victory')return;
    resizeCanvas();if(gameState==='playing')update(dt);draw();
}

function update(dt){
    dayTime+=dt;
    dayNightPhase = (Math.sin(dayTime * 0.02) + 1) / 2; // 0~1 缓慢昼夜

    // buff选择系统（三选一）
    if(buffSelectionActive){
        if(selectedBuff && buffNotifyTimer > 0){
            // 已经选了，倒计时显示结果
            buffNotifyTimer -= dt;
            if(buffNotifyTimer <= 0){
                buffSelectionActive = false;
                selectedBuff = null;
                buffOptions = [];
            }
        } else if(!selectedBuff){
            // 还没选，暂停游戏逻辑（只绘制不更新）
            if(input.tapped){input.tapped=false;handleTap(input.tapX,input.tapY);}
            return;
        }
    }

    player.update(dt);
    camera.x=lerp(camera.x,player.x-screenW/2,0.08);camera.y=lerp(camera.y,player.y-screenH/(2*ISO.Y_SCALE),0.08);
    camera.x=clamp(camera.x,0,CONFIG.MAP_WIDTH-screenW);camera.y=clamp(camera.y,0,CONFIG.MAP_HEIGHT-screenH/ISO.Y_SCALE);

    // 更新建造点
    homeSpots.forEach(s=>s.update(dt));
    // 围栏升级闪光倒计时
    if(fenceUpgradeFlash > 0) fenceUpgradeFlash -= dt;

    for(let i=enemies.length-1;i>=0;i--){enemies[i].update(dt);if(enemies[i].hp<=0)enemies.splice(i,1);}
    buildings.forEach(b=>b.update(dt));
    // 更新仓库小人
    workers.forEach(w=>w.update(dt));

    // 更新守卫敌人
    if(window._guardianEnemies){
        for(let i=window._guardianEnemies.length-1;i>=0;i--){
            window._guardianEnemies[i].update(dt);
            if(window._guardianEnemies[i].hp<=0) window._guardianEnemies.splice(i,1);
        }
    }

    // 更新资源矿脉
    resourceDeposits.forEach(d=>d.update(dt));

    // 更新敌方城邦
    enemyCamps.forEach(c => c.update(dt));
    // 突袭警告倒计时
    if (raidWarning > 0) raidWarning -= dt;

    // 更新攻城敌人
    const hadSiegeEnemies = siegeEnemies.length > 0;
    for(let i=siegeEnemies.length-1;i>=0;i--){
        siegeEnemies[i].update(dt);
        if(siegeEnemies[i].hp<=0)siegeEnemies.splice(i,1);
    }
    // 攻城波全灭 -> 触发buff选择（只有正式波次且未给过奖励时才触发）
    if(hadSiegeEnemies && siegeEnemies.length===0 && siegeWave>0 && !buffSelectionActive && !_waveRewardGiven){
        _waveRewardGiven = true; // 标记当前波次已给奖励
        triggerBuffSelection();
    }

    // 更新掉落物
    for(let i=drops.length-1;i>=0;i--){
        drops[i].update(dt);
        if(drops[i].life<=0)drops.splice(i,1);
    }

    // 攻城预警倒计时
    if(siegeWarning>0) siegeWarning-=dt;
    if(screenHitFlash>0) screenHitFlash-=dt;
    if(homeHitFlash>0) homeHitFlash-=dt;
    if(homeHitWarningTimer>0) homeHitWarningTimer-=dt;
    if(raidWarning>0) raidWarning-=dt;

    // ===== 攻城波次系统 =====
    siegeTimer-=dt;
    if(siegeTimer<=10&&siegeTimer>9.9){
        // 10秒预警
        siegeWarning=10;
        const nextWave = siegeWave + 1;
        if(nextWave >= 3){
            addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-60,'🔥 强敌来袭！准备迎战！','#FF0000');
            addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-40,'快回营地防守！','#FFAA00');
        } else {
            addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-60,'⚠️ 敌人即将攻城！','#FF4444');
        }
    }
    if(siegeTimer<=0){
        siegeTimer=CONFIG.SIEGE_INTERVAL;
        siegeWave++;
        _waveRewardGiven=false; // 新波次重置奖励标记
        spawnSiegeWave();
    }

    for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=0.05;p.life-=dt*2;if(p.life<=0)particles.splice(i,1);}
    for(let i=floatingTexts.length-1;i>=0;i--){const f=floatingTexts[i];f.y-=dt*30;f.life-=dt;if(f.life<=0)floatingTexts.splice(i,1);}
    for(let i=bullets.length-1;i>=0;i--){bullets[i].t+=dt*5;if(bullets[i].t>=1)bullets.splice(i,1);}

    // 更新玩家远程弹道
    for(let i=playerProjectiles.length-1;i>=0;i--){
        const p=playerProjectiles[i];
        p.t+=dt*CONFIG.PLAYER_PROJECTILE_SPEED;
        if(p.t>=1){
            // 命中目标
            if(p.target&&p.target.hp>0){
                p.target.takeDamage(p.dmg);
                const particleColor=p.crit?'#FFCC00':'#4FC3F7';
                for(let j=0;j<(p.crit?10:6);j++)addParticle(p.target.x+randRange(-8,8),p.target.y+randRange(-8,8),particleColor,1,2);
                addParticle(p.target.x,p.target.y,'#FFCC00',3,2);
                if(p.crit) addFloatingText(p.target.x,p.target.y-40,'💥 暴击!','#FFCC00');
            }
            playerProjectiles.splice(i,1);
        }
    }

    // 更新激光/箭塔特效弹道
    for(let i=towerEffects.length-1;i>=0;i--){
        const e=towerEffects[i];
        const speed = (e.type==='laser'||e.type==='iceLaser') ? 2.5 : 4;
        e.t+=dt*speed; // 激光弹道速度更慢以便看到
        if(e.t>=1.1){towerEffects.splice(i,1);}
    }

    snowflakes.forEach(s=>{s.x+=s.wind+Math.sin(s.wobble)*0.3;s.wobble+=s.wobbleSpd*dt;s.y+=s.speed;if(s.y>screenH){s.y=-5;s.x=Math.random()*screenW;}if(s.x>screenW)s.x=0;});

    // 资源刷新（散落资源补充 + 树林/矿区自然再生由矿脉自行处理）
    resourceRespawnTimer+=dt;
    if(resourceRespawnTimer>CONFIG.RESOURCE_RESPAWN_TIME){
        resourceRespawnTimer=0;
        // 散落资源上限（树林矿区内由ResourceDeposit自行再生）
        const maxScatter=gamePhase>=2?18:10;
        const scatterRes=resources.filter(r=>!resourceDeposits.some(d=>d.resources.includes(r)));
        if(scatterRes.length<maxScatter){
            let types=['WOOD','STONE','COAL'];
            if(gamePhase>=2) types.push('IRON','CRYSTAL');
            const t=types[randInt(0,types.length-1)];
            // 优先在矿脉/树林/矿区附近再生，体现"自然再生"概念
            let x,y;
            const nearDeposit = resourceDeposits.length>0 && Math.random()<0.6;
            if(nearDeposit){
                const dep = resourceDeposits[randInt(0,resourceDeposits.length-1)];
                const a=Math.random()*Math.PI*2;
                const r=dep.radius*0.5+Math.random()*dep.radius*0.8;
                x=dep.x+Math.cos(a)*r;
                y=dep.y+Math.sin(a)*r;
                x=clamp(x,100,CONFIG.MAP_WIDTH-100);
                y=clamp(y,100,CONFIG.MAP_HEIGHT-100);
            } else {
                do{x=randRange(100,CONFIG.MAP_WIDTH-100);y=randRange(100,CONFIG.MAP_HEIGHT-100);}
                while(dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+80);
            }
            resources.push(new Resource(x,y,t));
        }
    }

    // 敌人刷新
    enemyRespawnTimer+=dt;
    if(enemyRespawnTimer>CONFIG.ENEMY_RESPAWN_TIME){
        enemyRespawnTimer=0;
        const maxEnemies=gamePhase>=2?CONFIG.ENEMY_COUNT+12:CONFIG.ENEMY_COUNT+4;
        if(enemies.length<maxEnemies){
            let x,y;
            do{x=randRange(100,CONFIG.MAP_WIDTH-100);y=randRange(100,CONFIG.MAP_HEIGHT-100);}
            while(dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+250);
            const type=Math.random()<CONFIG.WOLF_RATIO?'wolf':'orc';
            enemies.push(new Enemy(x,y,type));
        }
    }

    // 检查阶段升级（而非胜利）
    if(gamePhase===1 && homeSpots.filter(s=>s.phase===1||!s.phase).every(s=>s.built)){
        // 检查是否所有阶段1的建造点都建成
        const phase1All = BUILD_SPOTS_PHASE1.every(cfg => homeSpots.find(s=>s.id===cfg.id&&s.built));
        if(phase1All && !homeSpots.some(s=>s.phase===2)){
            triggerPhaseExpansion();
        }
    }
    // 检查阶段2完成 -> 真正胜利
    if(gamePhase===2 && homeSpots.every(s=>s.built)){
        gameState='victory';
    }

    // 阶段过渡动画
    if(phaseTransition>0) phaseTransition-=dt;
    if(expandNoticeTimer>0) expandNoticeTimer-=dt;

    if(input.tapped){input.tapped=false;handleTap(input.tapX,input.tapY);}
}

// ======================== 阶段扩展 ========================
function triggerPhaseExpansion(){
    gamePhase=2;
    phaseTransition=5; // 5秒过渡动画
    expandNotice='🏗️ 家园扩展！新资源、新建筑已解锁！';
    expandNoticeTimer=6;

    // 扩大地图
    CONFIG.MAP_WIDTH=2800;
    CONFIG.MAP_HEIGHT=2800;
    // 扩大家园半径
    CONFIG.HOME_RADIUS=320;
    // 增加家园血量
    homeMaxHp=2400;
    homeHp=Math.min(homeHp+800,homeMaxHp);

    // 重新生成地图
    generateMap();

    // ★ 激光塔移动到扩大后的最外围 ★
    const towerNewPositions = {
        'tower1': { offsetX: -280, offsetY: -280 }, // 左上外围
        'tower2': { offsetX: 280,  offsetY: 280  }, // 右下外围
    };
    homeSpots.forEach(spot => {
        if(towerNewPositions[spot.id]){
            const newPos = towerNewPositions[spot.id];
            const oldX = spot.x, oldY = spot.y;
            spot.offsetX = newPos.offsetX;
            spot.offsetY = newPos.offsetY;
            spot.x = CONFIG.HOME_X + newPos.offsetX;
            spot.y = CONFIG.HOME_Y + newPos.offsetY;
            // 如果已建造，同步移动建筑实体
            if(spot.built){
                const towerBuilding = buildings.find(b => (b.type === 'TOWER') && Math.abs(b.x - oldX) < 5 && Math.abs(b.y - oldY) < 5);
                if(towerBuilding){
                    towerBuilding.x = spot.x;
                    towerBuilding.y = spot.y;
                }
            }
            // 移动特效
            addFloatingText(spot.x, spot.y - 40, '🔴 激光塔前移！', '#FF6644');
            for(let i = 0; i < 12; i++) addParticle(spot.x + randRange(-20,20), spot.y + randRange(-20,20), '#FF4422', 1, 3);
        }
    });

    // 添加阶段2建造点
    BUILD_SPOTS_PHASE2.forEach(cfg=>{
        const spot=new HomeSpot(cfg);
        spot.phase=2;
        homeSpots.push(spot);
    });

    // 生成新资源矿脉（阶段2矿脉）
    const phase2Deposits = [
        { cfg: DEPOSIT_CONFIGS.IRON_VEIN,    angle: -Math.PI*0.6, dist: 550 },
        { cfg: DEPOSIT_CONFIGS.IRON_VEIN,    angle: Math.PI*0.6,  dist: 580 },
        { cfg: DEPOSIT_CONFIGS.CRYSTAL_CAVE, angle: -Math.PI*0.1, dist: 620 },
        { cfg: DEPOSIT_CONFIGS.CRYSTAL_CAVE, angle: Math.PI*0.9,  dist: 600 },
        { cfg: DEPOSIT_CONFIGS.TREASURE,     angle: Math.PI*0.15, dist: 650 },
        // 补充一些基础矿脉到新区域
        { cfg: DEPOSIT_CONFIGS.WOOD_GROVE,   angle: -Math.PI*0.45,dist: 500 },
        { cfg: DEPOSIT_CONFIGS.COAL_MINE,    angle: Math.PI*0.45, dist: 520 },
    ];

    phase2Deposits.forEach((p,i) => {
        const dx = CONFIG.HOME_X + Math.cos(p.angle) * p.dist;
        const dy = CONFIG.HOME_Y + Math.sin(p.angle) * p.dist;
        const cx = clamp(dx, 150, CONFIG.MAP_WIDTH-150);
        const cy = clamp(dy, 150, CONFIG.MAP_HEIGHT-150);
        const dep = new ResourceDeposit(cx, cy, p.cfg, 'dep2_'+i);
        resourceDeposits.push(dep);
        const depResources = dep.spawnResources();
        resources.push(...depResources);
        const guards = dep.spawnGuardians();
        if(!window._guardianEnemies) window._guardianEnemies=[];
        window._guardianEnemies.push(...guards);
    });

    // 少量散落补充资源
    for(let i=0;i<10;i++){
        let x,y;
        do{x=randRange(100,CONFIG.MAP_WIDTH-100);y=randRange(100,CONFIG.MAP_HEIGHT-100);}
        while(dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+150);
        resources.push(new Resource(x,y,['WOOD','STONE','COAL'][randInt(0,2)]));
    }
    // 增加敌人
    for(let i=0;i<10;i++){
        let x,y;
        do{x=randRange(100,CONFIG.MAP_WIDTH-100);y=randRange(100,CONFIG.MAP_HEIGHT-100);}
        while(dist({x,y},{x:CONFIG.HOME_X,y:CONFIG.HOME_Y})<CONFIG.HOME_RADIUS+300);
        enemies.push(new Enemy(x,y,Math.random()<0.6?'wolf':'orc'));
    }

    // 闪烁特效
    for(let i=0;i<30;i++) addParticle(CONFIG.HOME_X+randRange(-100,100),CONFIG.HOME_Y+randRange(-100,100),'#FFD700',1,4);
    addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-120,'🏗️ 家园扩展！地图扩大！','#FFD700');
    addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-90,'⛏️ 铁矿和💎水晶已出现！','#AA66FF');

    // 阶段2：更强的敌方城邦
    const phase2CampConfigs = [
        {
            name: '暗影要塞', color: '#664488', radius: 120, hp: 800, level: 2,
            raidInterval: 40, raidCount: 6, raidStrength: 1.4, defenderCount: 7,
            rewards: { wood: 30, stone: 25, coal: 15, iron: 12, crystal: 8 },
            bonusReward: () => { player.atk += 12; addFloatingText(player.x, player.y - 50, '攻击力+12!', '#FF5722'); },
            angle: -Math.PI * 0.3, dist: 1250
        },
        {
            name: '冰霜军团', color: '#446688', radius: 130, hp: 1000, level: 2,
            raidInterval: 35, raidCount: 8, raidStrength: 1.8, defenderCount: 8,
            rewards: { wood: 35, stone: 30, coal: 20, iron: 18, crystal: 12 },
            bonusReward: () => { homeMaxHp += 150; homeHp = Math.min(homeMaxHp, homeHp + 200); addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - 60, '家园+200HP +150最大HP!', '#FFD700'); },
            angle: Math.PI * 0.8, dist: 1300
        },
    ];

    phase2CampConfigs.forEach(cfg => {
        const cx = clamp(CONFIG.HOME_X + Math.cos(cfg.angle) * cfg.dist, 200, CONFIG.MAP_WIDTH - 200);
        const cy = clamp(CONFIG.HOME_Y + Math.sin(cfg.angle) * cfg.dist, 200, CONFIG.MAP_HEIGHT - 200);
        const camp = new EnemyCamp(cx, cy, cfg);
        const defs = camp.spawnDefenders();
        if (!window._guardianEnemies) window._guardianEnemies = [];
        window._guardianEnemies.push(...defs);
        enemyCamps.push(camp);
    });
    addFloatingText(CONFIG.HOME_X, CONFIG.HOME_Y - 60, '⚔️ 新的敌方城邦出现了！', '#FF4444');
}

// ======================== 攻城波次生成 ========================
// 敌人从四面八方进攻
function spawnSiegeWave(){
    // 第三波开始强度大幅提升
    let count;
    if(siegeWave <= 2){
        // 前两波：温和
        count = CONFIG.SIEGE_ENEMY_COUNT + Math.floor(siegeWave * 0.5) + (gamePhase>=2?1:0);
    } else {
        // 第三波开始：数量适度增加
        const extraWaves = siegeWave - 2;
        count = CONFIG.SIEGE_ENEMY_COUNT + 2 + Math.floor(extraWaves * 1.5) + (gamePhase>=2?2:0);
    }
    siegeWaveTotalEnemies=count;
    siegeWaveKilledEnemies=0;

    const waveLabel = siegeWave >= 3 ? `⚔️ 第${siegeWave}波强攻！(${count}只)🔥` : `⚔️ 第${siegeWave}波攻城！(${count}只)`;
    const waveColor = siegeWave >= 3 ? '#FF0000' : '#FF2222';
    addFloatingText(CONFIG.HOME_X,CONFIG.HOME_Y-80,waveLabel,waveColor);

    for(let i=0;i<count;i++){
        // 从地图四周随机方向生成（不只是上方）
        const side = randInt(0, 3); // 0上 1右 2下 3左
        let x, y;
        switch(side){
            case 0: // 上方
                x = CONFIG.HOME_X + randRange(-350, 350);
                y = Math.max(50, CONFIG.HOME_Y - CONFIG.HOME_RADIUS - 250 - randRange(50, 200));
                break;
            case 1: // 右方
                x = Math.min(CONFIG.MAP_WIDTH - 50, CONFIG.HOME_X + CONFIG.HOME_RADIUS + 250 + randRange(50, 200));
                y = CONFIG.HOME_Y + randRange(-350, 350);
                break;
            case 2: // 下方
                x = CONFIG.HOME_X + randRange(-350, 350);
                y = Math.min(CONFIG.MAP_HEIGHT - 50, CONFIG.HOME_Y + CONFIG.HOME_RADIUS + 250 + randRange(50, 200));
                break;
            case 3: // 左方
                x = Math.max(50, CONFIG.HOME_X - CONFIG.HOME_RADIUS - 250 - randRange(50, 200));
                y = CONFIG.HOME_Y + randRange(-350, 350);
                break;
        }
        // 第三波开始，传入更高的wave等效值来增加数值
        const effectiveWave = siegeWave >= 3 ? siegeWave + Math.floor((siegeWave-2)*0.8) : siegeWave;
        siegeEnemies.push(new SiegeEnemy(clamp(x, 50, CONFIG.MAP_WIDTH-50), clamp(y, 50, CONFIG.MAP_HEIGHT-50), effectiveWave));
    }
}

function handleTap(sx,sy){
    if(gameState==='over'&&sx>screenW/2-80&&sx<screenW/2+80&&sy>screenH/2+30&&sy<screenH/2+75){restartGame();return;}
    if(gameState==='victory'&&sx>screenW/2-80&&sx<screenW/2+80&&sy>screenH/2+60&&sy<screenH/2+105){restartGame();return;}

    // buff三选一点击处理
    if(buffSelectionActive && !selectedBuff){
        handleBuffSelection(sx, sy);
        return; // 选择界面时不穿透点击
    }

    // 将屏幕坐标转换为世界坐标（考虑全局等距变换）
    const skewX = 0, scaleY = 1;
    const unSkewedY = sy / scaleY;
    const unSkewedX = sx - skewX * unSkewedY;
    const wx = unSkewedX + camera.x, wy = unSkewedY / ISO.Y_SCALE + camera.y;
    for(const e of enemies){if(dist({x:wx,y:wy},e)<40&&dist(player,e)<player.atkRange+30){if(player.atkCd<=0)player.attack(e);return;}}
}

function triggerBuffSelection(){
    // ★ 守城奖励三选一，只显示满足条件的buff ★
    const available = ALL_BUFFS.filter(b => b.condition());
    const shuffled = [...available].sort(()=>Math.random()-0.5);
    buffOptions = shuffled.slice(0, Math.min(3, shuffled.length)); // 随机抽最多3个
    buffSelectionActive = true;
    selectedBuff = null;
    buffNotifyTimer = 0;
    // 计算选项卡的点击区域（屏幕坐标）
    _buffCardRects = [];
    const cardW = 160, cardH = 190, gap = 24;
    const cardCount = buffOptions.length;
    const totalW = cardW * cardCount + gap * (cardCount - 1);
    const startX = (screenW - totalW) / 2;
    const cardY = screenH / 2 - 20;
    for(let i = 0; i < cardCount; i++){
        _buffCardRects.push({
            x: startX + i * (cardW + gap),
            y: cardY,
            w: cardW,
            h: cardH,
            idx: i
        });
    }
    addFloatingText(player.x, player.y - 60, '🎉 守城成功！选择一个奖励！', '#FFD700');
    for(let j=0;j<20;j++) addParticle(player.x+randRange(-30,30),player.y+randRange(-30,30),'#FFD700',1,3);
}
let _buffCardRects = [];
let _buffHoverIdx = -1;

function handleBuffSelection(sx, sy){
    if(!buffSelectionActive || !buffOptions || buffOptions.length === 0) return false;
    // 已经选了，正在显示结果通知
    if(selectedBuff && buffNotifyTimer > 0) return false;
    for(let i = 0; i < _buffCardRects.length; i++){
        const r = _buffCardRects[i];
        if(sx >= r.x && sx <= r.x + r.w && sy >= r.y && sy <= r.y + r.h){
            const buff = buffOptions[i];
            buff.apply();
            selectedBuff = buff;
            buffNotifyTimer = 2.5; // 选完后显示2.5秒结果
            addFloatingText(player.x, player.y - 60, `获得 ${buff.name}！`, '#FFD700');
            for(let j=0;j<15;j++) addParticle(player.x+randRange(-30,30),player.y+randRange(-30,30),'#FFD700',1,3);
            return true;
        }
    }
    return true; // 点击了但没选中，仍消费这次点击（不穿透）
}

function drawBuffSelection(){
    if(!buffSelectionActive) return;

    // === 如果已选择，显示结果通知后消失 ===
    if(selectedBuff && buffNotifyTimer > 0){
        const bannerH = 80;
        const bannerY = screenH/2 - bannerH/2;
        const fadeAlpha = Math.min(1, buffNotifyTimer * 2);
        const rarityInfo = BUFF_RARITY[selectedBuff.rarity] || BUFF_RARITY.COMMON;
        ctx.save();
        ctx.globalAlpha = fadeAlpha;
        const grad = ctx.createLinearGradient(0, bannerY, 0, bannerY + bannerH);
        grad.addColorStop(0, 'rgba(10,15,40,0.0)');
        grad.addColorStop(0.2, 'rgba(10,15,40,0.85)');
        grad.addColorStop(0.8, 'rgba(10,15,40,0.85)');
        grad.addColorStop(1, 'rgba(10,15,40,0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, bannerY, screenW, bannerH);
        ctx.strokeStyle = rarityInfo.color; ctx.lineWidth = 2; ctx.globalAlpha = fadeAlpha * 0.6;
        ctx.beginPath(); ctx.moveTo(screenW*0.15, bannerY+12); ctx.lineTo(screenW*0.85, bannerY+12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(screenW*0.15, bannerY+bannerH-12); ctx.lineTo(screenW*0.85, bannerY+bannerH-12); ctx.stroke();
        ctx.globalAlpha = fadeAlpha;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFD700'; ctx.font = 'bold 20px "Segoe UI",Arial';
        ctx.shadowColor = 'rgba(255,215,0,0.6)'; ctx.shadowBlur = 10;
        ctx.fillText(`⬆ 守城胜利！第 ${siegeWave} 波`, screenW/2, bannerY + 32);
        ctx.shadowBlur = 0;
        ctx.fillStyle = rarityInfo.color; ctx.font = 'bold 18px "Segoe UI",Arial';
        ctx.fillText(`[${rarityInfo.label}] 获得: ${selectedBuff.name}`, screenW/2, bannerY + 55);
        ctx.fillStyle = '#4CFF6C'; ctx.font = '14px "Segoe UI",Arial';
        ctx.fillText(selectedBuff.desc, screenW/2, bannerY + 72);
        ctx.restore();
        return;
    }

    // === 未选择，显示三选一UI ===
    if(!buffOptions || buffOptions.length === 0) return;

    ctx.save();

    // 半透明全屏遮罩（暂停感）
    ctx.fillStyle = 'rgba(5,10,30,0.65)';
    ctx.fillRect(0, 0, screenW, screenH);

    // 标题
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 26px "Segoe UI",Arial';
    ctx.shadowColor = 'rgba(255,215,0,0.7)'; ctx.shadowBlur = 15;
    ctx.fillText(`⚔️ 守城胜利！选择一个奖励 ⚔️`, screenW/2, screenH/2 - 60);
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#AAC0DD'; ctx.font = '14px "Segoe UI",Arial';
    ctx.fillText(`第 ${siegeWave} 波 · 选择你的奖励`, screenW/2, screenH/2 - 35);

    // 绘制选项卡
    const cardW = 160, cardH = 190, gap = 24;
    const cardCount = buffOptions.length;
    const totalW = cardW * cardCount + gap * (cardCount - 1);
    const startX = (screenW - totalW) / 2;
    const cardY = screenH / 2 - 20;

    for(let i = 0; i < buffOptions.length; i++){
        const buff = buffOptions[i];
        const rarityKey = buff.rarity || 'COMMON';
        const rar = BUFF_RARITY[rarityKey] || BUFF_RARITY.COMMON;
        const cx = startX + i * (cardW + gap);
        const cy = cardY;
        const isHover = (_buffHoverIdx === i);

        // 更新点击区域
        if(_buffCardRects[i]){
            _buffCardRects[i].x = cx;
            _buffCardRects[i].y = cy;
            _buffCardRects[i].h = cardH;
        }

        // ★ 卡片光晕（按稀有度颜色）★
        if(isHover){
            ctx.shadowColor = rar.glowColor; ctx.shadowBlur = 22;
        } else if(rarityKey === 'LEGENDARY' || rarityKey === 'MYTHIC'){
            // 传奇和神话即使不hover也有微弱光晕
            ctx.shadowColor = rar.glowColor; ctx.shadowBlur = 8;
        }

        // ★ 卡片背景（按稀有度颜色）★
        ctx.fillStyle = isHover ? 'rgba(40,50,80,0.95)' : rar.bgColor;
        roundRect(ctx, cx, cy, cardW, cardH, 12);
        ctx.fill();

        // ★ 卡片边框（按稀有度颜色）★
        ctx.strokeStyle = isHover ? '#FFFFFF' : rar.borderColor;
        ctx.lineWidth = isHover ? 3 : (rarityKey === 'MYTHIC' ? 2.5 : 2);
        roundRect(ctx, cx, cy, cardW, cardH, 12);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // ★ 稀有度标签（卡片顶部横条）★
        const labelH = 22;
        ctx.fillStyle = rar.labelBg;
        roundRect(ctx, cx, cy, cardW, labelH, [12, 12, 0, 0]);
        ctx.fill();
        // 稀有度文字
        ctx.font = 'bold 11px "Segoe UI",Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = rar.color;
        ctx.fillText(`— ${rar.label} —`, cx + cardW/2, cy + 15);

        // buff 图标
        ctx.font = '36px "Segoe UI Emoji","Segoe UI",Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFFFFF';
        const emoji = buff.name.match(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u);
        ctx.fillText(emoji ? emoji[0] : '✨', cx + cardW/2, cy + 60);

        // buff 名称（去掉emoji），用稀有度颜色
        const nameClean = buff.name.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]\s*/u, '');
        ctx.font = 'bold 16px "Segoe UI",Arial';
        ctx.fillStyle = rar.color;
        ctx.fillText(nameClean, cx + cardW/2, cy + 90);

        // buff 描述 - 自动换行
        ctx.font = '13px "Segoe UI",Arial';
        ctx.fillStyle = '#BBDDFF';
        const descLines = wrapText(buff.desc, cardW - 20);
        descLines.forEach((line, li) => {
            ctx.fillText(line, cx + cardW/2, cy + 116 + li * 18);
        });

        // 底部提示
        ctx.font = '12px "Segoe UI",Arial';
        ctx.fillStyle = isHover ? '#FFD700' : '#889AAA';
        ctx.fillText(isHover ? '[ 点击选择 ]' : '点击选择', cx + cardW/2, cy + cardH - 14);
    }

    ctx.restore();
}

// 简易文字自动换行
function wrapText(text, maxW){
    if(!text) return [''];
    const lines = [];
    let line = '';
    for(let i = 0; i < text.length; i++){
        line += text[i];
        // 粗略估算：每个字符约8px宽
        if(line.length * 8 > maxW && i < text.length - 1){
            lines.push(line);
            line = '';
        }
    }
    if(line) lines.push(line);
    return lines;
}

function draw(){
    ctx.clearRect(0,0,screenW,screenH);
    // 更丰富的天空渐变背景
    const skyGrad = ctx.createLinearGradient(0, 0, 0, screenH);
    skyGrad.addColorStop(0, '#D0DCE8');
    skyGrad.addColorStop(0.4, '#C8D4E2');
    skyGrad.addColorStop(1, '#B8C8D8');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0,0,screenW,screenH);

    // ★★★ 应用全局等距投影变换 ★★★
    // 通过仿射变换让整个世界呈现真正的3D俯视角效果
    // 这会将方形网格变为菱形网格，产生经典的等距视角
    ctx.save();
    const skewX = 0;    // 不倾斜，正俯视角
    const scaleY = 1;   // 不额外压缩
    // 以屏幕中心为基准应用变换（当前为无变换）
    ctx.translate(screenW * 0.5, 0);
    ctx.transform(1, 0, skewX, scaleY, 0, 0);
    ctx.translate(-screenW * 0.5, 0);

    drawMap();
    // 绘制矿脉范围（底层）
    resourceDeposits.forEach(d=>d.draw());
    // 绘制敌方城邦
    enemyCamps.forEach(c=>c.draw());
    drawHome();

    // === Z排序：收集所有世界实体，按Y坐标排序绘制 ===
    const drawables = [];
    buildings.forEach(b => drawables.push({y: b.y, draw: () => b.draw()}));
    workers.forEach(w => drawables.push({y: w.y, draw: () => w.draw()}));
    drops.forEach(d => drawables.push({y: d.y, draw: () => d.draw()}));
    resources.forEach(r => drawables.push({y: r.y, draw: () => r.draw()}));
    enemies.forEach(e => { if(e.hp>0) drawables.push({y: e.y, draw: () => e.draw()}); });
    if(window._guardianEnemies) window._guardianEnemies.forEach(e => { if(e.hp>0) drawables.push({y: e.y, draw: () => e.draw()}); });
    siegeEnemies.forEach(e => { if(e.hp>0) drawables.push({y: e.y, draw: () => e.draw()}); });
    drawables.push({y: player.y, draw: () => player.draw()});
    drawables.sort((a,b) => a.y - b.y);
    drawables.forEach(d => d.draw());

    bullets.forEach(b=>{const bx=lerp(b.x,b.tx,b.t)-camera.x,by=(lerp(b.y,b.ty,b.t)-camera.y)*ISO.Y_SCALE;
        ctx.fillStyle='#AABBCC';ctx.beginPath();ctx.arc(bx,by,3,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='rgba(170,187,204,0.3)';ctx.beginPath();ctx.arc(bx,by,6,0,Math.PI*2);ctx.fill();});

    // 激光塔/魔法塔弹道特效
    towerEffects.forEach(e=>{
        const t=e.t;
        const sx=e.sx-camera.x, sy=(e.sy-camera.y)*ISO.Y_SCALE;
        const tx=e.tx-camera.x, ty=(e.ty-camera.y)*ISO.Y_SCALE;
        const bx=lerp(sx,tx,Math.min(t,1));
        const by=lerp(sy,ty,Math.min(t,1));
        if(e.type==='laser'){
            // 红色激光束 - 瞬间打击
            const alpha=Math.max(0,1-t*2.5);
            // 外发光
            ctx.save();
            ctx.globalAlpha=alpha*0.2;
            ctx.strokeStyle='#FF6644';ctx.lineWidth=12;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            // 主激光
            ctx.globalAlpha=alpha*0.7;
            ctx.strokeStyle='#FF2200';ctx.lineWidth=4;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            // 核心白光
            ctx.globalAlpha=alpha;
            ctx.strokeStyle='#FFDDAA';ctx.lineWidth=1.5;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            // 命中点爆闪
            if(t<0.5){
                ctx.globalAlpha=alpha*0.8;
                ctx.fillStyle='#FF4422';ctx.beginPath();ctx.arc(tx,ty,12*(1-t*2),0,Math.PI*2);ctx.fill();
                ctx.fillStyle='#FFCC88';ctx.beginPath();ctx.arc(tx,ty,5*(1-t*2),0,Math.PI*2);ctx.fill();
            }
            // 激光电弧
            ctx.globalAlpha=alpha*0.5;
            ctx.strokeStyle='#FFAA44';ctx.lineWidth=1;
            for(let i=0;i<2;i++){
                ctx.beginPath();
                const segments=6;
                for(let j=0;j<=segments;j++){
                    const frac=j/segments;
                    const mx=lerp(sx,tx,frac)+randRange(-5,5);
                    const my=lerp(sy,ty,frac)+randRange(-5,5);
                    if(j===0)ctx.moveTo(mx,my);else ctx.lineTo(mx,my);
                }
                ctx.stroke();
            }
            ctx.restore();
        }else if(e.type==='iceLaser'){
            // 冰蓝激光束
            const alpha=Math.max(0,1-t*2.2);
            ctx.save();
            ctx.globalAlpha=alpha*0.2;
            ctx.strokeStyle='#81D4FA';ctx.lineWidth=14;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            ctx.globalAlpha=alpha*0.6;
            ctx.strokeStyle='#4FC3F7';ctx.lineWidth=5;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            ctx.globalAlpha=alpha;
            ctx.strokeStyle='#E0F7FA';ctx.lineWidth=2;
            ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
            // 命中冰花
            if(t<0.5){
                ctx.globalAlpha=alpha*0.6;
                ctx.fillStyle='#4FC3F7';ctx.beginPath();ctx.arc(tx,ty,14*(1-t*2),0,Math.PI*2);ctx.fill();
                ctx.fillStyle='#E0F7FA';ctx.beginPath();ctx.arc(tx,ty,6*(1-t*2),0,Math.PI*2);ctx.fill();
                // 冰晶飞散
                for(let i=0;i<4;i++){
                    const a=i/4*Math.PI*2+t*6;
                    const r=8+t*15;
                    ctx.fillStyle='rgba(129,212,250,0.4)';
                    ctx.beginPath();
                    const dx=tx+Math.cos(a)*r, dy=ty+Math.sin(a)*r;
                    ctx.moveTo(dx,dy-2);ctx.lineTo(dx+2,dy);ctx.lineTo(dx,dy+2);ctx.lineTo(dx-2,dy);ctx.closePath();ctx.fill();
                }
            }
            ctx.restore();
        }else if(e.type==='magic'){
            // 魔法弹 - 紫色闪电球
            ctx.fillStyle='#AA66FF';ctx.beginPath();ctx.arc(bx,by,6,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=0.5;ctx.fillStyle='#CC88FF';ctx.beginPath();ctx.arc(bx,by,10,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=0.2;ctx.fillStyle='#DDAAFF';ctx.beginPath();ctx.arc(bx,by,16,0,Math.PI*2);ctx.fill();
            ctx.globalAlpha=1;
            // 闪电拖尾
            ctx.strokeStyle='rgba(170,100,255,0.6)';ctx.lineWidth=2;
            ctx.beginPath();
            for(let i=0;i<4;i++){
                const tt=Math.max(0,t-i*0.06);
                const tx2=lerp(sx,tx,tt)+randRange(-3,3);
                const ty2=lerp(sy,ty,tt)+randRange(-3,3);
                if(i===0)ctx.moveTo(tx2,ty2);else ctx.lineTo(tx2,ty2);
            }
            ctx.stroke();
            // 命中魔法爆炸
            if(t>=0.85){
                const explR=20*(t-0.85)*6.67;
                ctx.globalAlpha=0.4;ctx.fillStyle='#AA66FF';ctx.beginPath();ctx.arc(bx,by,explR,0,Math.PI*2);ctx.fill();
                ctx.globalAlpha=0.6;ctx.strokeStyle='#CC88FF';ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,explR*0.7,0,Math.PI*2);ctx.stroke();
                ctx.globalAlpha=1;
            }
        }
    });

    // 玩家远程弹道（更大更华丽的冰矢）
    playerProjectiles.forEach(p=>{
        const bx=lerp(p.x,p.tx,p.t)-camera.x;
        const by=(lerp(p.y,p.ty,p.t)-camera.y)*ISO.Y_SCALE;
        const a=Math.atan2((p.ty-p.y)*ISO.Y_SCALE,p.tx-p.x);
        ctx.save();ctx.translate(bx,by);ctx.rotate(a);
        // 外层光晕
        ctx.globalAlpha=0.15;
        ctx.fillStyle=p.crit?'#FFCC00':'#4FC3F7';
        ctx.beginPath();ctx.ellipse(0,0,18,8,0,0,Math.PI*2);ctx.fill();
        ctx.globalAlpha=1;
        // 箭身发光（更大）
        ctx.fillStyle=p.crit?'#FFCC00':'#4FC3F7';ctx.fillRect(-12,-2.5,24,5);
        ctx.fillStyle=p.crit?'#FFE082':'#E0F7FA';ctx.fillRect(-10,-1,20,2);
        // 箭头（更大三角）
        ctx.fillStyle=p.crit?'#FFD700':'#81D4FA';
        ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(8,-5);ctx.lineTo(8,5);ctx.closePath();ctx.fill();
        // 箭头高光
        ctx.fillStyle=p.crit?'#FFF8E1':'#E0F7FA';
        ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(9,-2);ctx.lineTo(9,2);ctx.closePath();ctx.fill();
        // 箭尾羽
        ctx.fillStyle='rgba(79,195,247,0.5)';
        ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(-16,-4);ctx.lineTo(-14,0);ctx.lineTo(-16,4);ctx.closePath();ctx.fill();
        ctx.restore();
        // 发光拖尾（更多层更明显）
        for(let i=0;i<5;i++){
            const tt=Math.max(0,p.t-i*0.04);
            const tx2=lerp(p.x,p.tx,tt)-camera.x;
            const ty2=(lerp(p.y,p.ty,tt)-camera.y)*ISO.Y_SCALE;
            ctx.globalAlpha=(0.4-i*0.08);
            ctx.fillStyle=p.crit?'#FFCC00':'#4FC3F7';
            ctx.beginPath();ctx.arc(tx2,ty2,5-i*0.8,0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha=1;
    });

    particles.forEach(p=>{ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x-camera.x,(p.y-camera.y)*ISO.Y_SCALE,p.size*p.life,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
    floatingTexts.forEach(f=>{ctx.globalAlpha=Math.min(1,f.life*2);ctx.fillStyle=f.color;ctx.font='bold 14px "Segoe UI",Arial';ctx.textAlign='center';
        ctx.shadowColor=f.color;ctx.shadowBlur=4;ctx.fillText(f.text,f.x-camera.x,(f.y-camera.y)*ISO.Y_SCALE);ctx.shadowBlur=0;});ctx.globalAlpha=1;

    // ★★★ 恢复canvas变换（世界渲染结束，后续为屏幕空间UI） ★★★
    ctx.restore();

    snowflakes.forEach(s=>{ctx.globalAlpha=s.alpha;ctx.fillStyle='#FFF';ctx.beginPath();ctx.arc(s.x,s.y,s.size,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;

    // 昼夜效果
    const nightAlpha = dayNightPhase * 0.12;
    if(nightAlpha>0.01){ctx.fillStyle=`rgba(10,10,40,${nightAlpha})`;ctx.fillRect(0,0,screenW,screenH);}

    // 暗角 + 大气透视
    const vg=ctx.createRadialGradient(screenW/2,screenH/2,screenW*0.25,screenW/2,screenH/2,screenW*0.75);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(0.7,'rgba(0,0,15,0.04)');vg.addColorStop(1,'rgba(0,0,30,0.18)');ctx.fillStyle=vg;ctx.fillRect(0,0,screenW,screenH);

    // 顶部天光效果
    ctx.save();
    const topGlow = ctx.createLinearGradient(0, 0, 0, screenH * 0.15);
    topGlow.addColorStop(0, 'rgba(200,220,255,0.06)');
    topGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, screenW, screenH * 0.15);
    ctx.restore();

    // === 受击屏幕闪红 ===
    if(screenHitFlash>0){
        const flashAlpha=screenHitFlash*0.6;
        ctx.fillStyle=`rgba(255,0,0,${flashAlpha})`;
        ctx.fillRect(0,0,screenW,screenH);
        // 红色边框闪烁
        const borderW=Math.min(40,screenHitFlash*120);
        ctx.save();
        const hfg1=ctx.createLinearGradient(0,0,borderW,0);
        hfg1.addColorStop(0,`rgba(255,20,20,${flashAlpha*0.8})`);hfg1.addColorStop(1,'rgba(255,20,20,0)');
        ctx.fillStyle=hfg1;ctx.fillRect(0,0,borderW,screenH);
        const hfg2=ctx.createLinearGradient(screenW,0,screenW-borderW,0);
        hfg2.addColorStop(0,`rgba(255,20,20,${flashAlpha*0.8})`);hfg2.addColorStop(1,'rgba(255,20,20,0)');
        ctx.fillStyle=hfg2;ctx.fillRect(screenW-borderW,0,borderW,screenH);
        const hfg3=ctx.createLinearGradient(0,0,0,borderW);
        hfg3.addColorStop(0,`rgba(255,20,20,${flashAlpha*0.8})`);hfg3.addColorStop(1,'rgba(255,20,20,0)');
        ctx.fillStyle=hfg3;ctx.fillRect(0,0,screenW,borderW);
        const hfg4=ctx.createLinearGradient(0,screenH,0,screenH-borderW);
        hfg4.addColorStop(0,`rgba(255,20,20,${flashAlpha*0.8})`);hfg4.addColorStop(1,'rgba(255,20,20,0)');
        ctx.fillStyle=hfg4;ctx.fillRect(0,screenH-borderW,screenW,borderW);
        ctx.restore();
    }

    // === 家园受击屏幕闪红 ===
    if(homeHitFlash>0){
        const hfa=homeHitFlash*0.4;
        ctx.save();
        ctx.fillStyle=`rgba(255,30,0,${hfa*0.3})`;
        ctx.fillRect(0,0,screenW,screenH);
        // 红色边框脉冲
        const hBorderW=Math.min(50,homeHitFlash*150);
        const hg1=ctx.createLinearGradient(0,0,hBorderW,0);
        hg1.addColorStop(0,`rgba(255,0,0,${hfa*0.6})`);hg1.addColorStop(1,'rgba(255,0,0,0)');
        ctx.fillStyle=hg1;ctx.fillRect(0,0,hBorderW,screenH);
        const hg2=ctx.createLinearGradient(screenW,0,screenW-hBorderW,0);
        hg2.addColorStop(0,`rgba(255,0,0,${hfa*0.6})`);hg2.addColorStop(1,'rgba(255,0,0,0)');
        ctx.fillStyle=hg2;ctx.fillRect(screenW-hBorderW,0,hBorderW,screenH);
        const hg3=ctx.createLinearGradient(0,0,0,hBorderW);
        hg3.addColorStop(0,`rgba(255,0,0,${hfa*0.6})`);hg3.addColorStop(1,'rgba(255,0,0,0)');
        ctx.fillStyle=hg3;ctx.fillRect(0,0,screenW,hBorderW);
        const hg4=ctx.createLinearGradient(0,screenH,0,screenH-hBorderW);
        hg4.addColorStop(0,`rgba(255,0,0,${hfa*0.6})`);hg4.addColorStop(1,'rgba(255,0,0,0)');
        ctx.fillStyle=hg4;ctx.fillRect(0,screenH-hBorderW,screenW,hBorderW);
        ctx.restore();
    }

    // === 家园被攻击大字红色警告 ===
    if(homeHitWarningTimer>0 && homeHitWarningText){
        ctx.save();
        const warnAlpha = Math.min(1, homeHitWarningTimer * 0.8);
        const shake = Math.sin(performance.now()/60) * 3;
        const homeP = homeHp/homeMaxHp;
        // 背景暗幕
        ctx.fillStyle=`rgba(80,0,0,${warnAlpha*0.25})`;
        ctx.fillRect(0,screenH*0.3,screenW,screenH*0.15);
        // 警告文字（居中大字）
        ctx.textAlign='center';
        ctx.font=`bold ${homeP<0.3?28:22}px "Segoe UI",Arial`;
        ctx.fillStyle=homeP<0.3?`rgba(255,50,50,${warnAlpha})`:`rgba(255,100,100,${warnAlpha})`;
        ctx.strokeStyle=`rgba(0,0,0,${warnAlpha*0.8})`;
        ctx.lineWidth=3;ctx.lineJoin='round';
        const wy=screenH*0.38+shake;
        ctx.strokeText(homeHitWarningText, screenW/2+shake, wy);
        ctx.fillText(homeHitWarningText, screenW/2+shake, wy);
        // 家园剩余HP提示
        ctx.font=`bold 16px "Segoe UI",Arial`;
        ctx.fillStyle=`rgba(255,200,100,${warnAlpha*0.9})`;
        ctx.strokeText(`家园HP: ${Math.ceil(homeHp)}/${homeMaxHp}`, screenW/2, wy+28);
        ctx.fillText(`家园HP: ${Math.ceil(homeHp)}/${homeMaxHp}`, screenW/2, wy+28);
        ctx.restore();
    }
    if(player){
        const wP=player.warmth/player.maxWarmth;
        const hP=player.hp/player.maxHp;

        // 低温蓝色光晕（体温<70%时开始，越低越强）
        if(wP<0.7){
            const coldIntensity=(0.7-wP)/0.7; // 0~1
            const pulse=0.04+Math.sin(performance.now()/800)*0.02;
            const coldAlpha=coldIntensity*(0.15+pulse);

            // 四周蓝色渐变光晕
            const coldGrad=ctx.createRadialGradient(screenW/2,screenH/2,screenW*0.2,screenW/2,screenH/2,screenW*0.7);
            coldGrad.addColorStop(0,'rgba(0,0,0,0)');
            coldGrad.addColorStop(0.6,'rgba(0,0,0,0)');
            coldGrad.addColorStop(0.85,`rgba(50,100,200,${coldAlpha*0.5})`);
            coldGrad.addColorStop(1,`rgba(30,60,150,${coldAlpha})`);
            ctx.fillStyle=coldGrad;
            ctx.fillRect(0,0,screenW,screenH);

            // 寒光边框（体温<50%开始出现，越低越明显）
            if(wP<0.5){
                const frostAlpha=((0.5-wP)/0.5)*0.3;
                const frostWidth=40+((0.5-wP)/0.5)*40; // 40~80px
                ctx.save();
                // 上边
                const frostGrad1=ctx.createLinearGradient(0,0,0,frostWidth);
                frostGrad1.addColorStop(0,`rgba(150,200,255,${frostAlpha})`);
                frostGrad1.addColorStop(1,'rgba(150,200,255,0)');
                ctx.fillStyle=frostGrad1;ctx.fillRect(0,0,screenW,frostWidth);
                // 下边
                const frostGrad2=ctx.createLinearGradient(0,screenH,0,screenH-frostWidth);
                frostGrad2.addColorStop(0,`rgba(150,200,255,${frostAlpha})`);
                frostGrad2.addColorStop(1,'rgba(150,200,255,0)');
                ctx.fillStyle=frostGrad2;ctx.fillRect(0,screenH-frostWidth,screenW,frostWidth);
                // 左边
                const frostGrad3=ctx.createLinearGradient(0,0,frostWidth,0);
                frostGrad3.addColorStop(0,`rgba(150,200,255,${frostAlpha})`);
                frostGrad3.addColorStop(1,'rgba(150,200,255,0)');
                ctx.fillStyle=frostGrad3;ctx.fillRect(0,0,frostWidth,screenH);
                // 右边
                const frostGrad4=ctx.createLinearGradient(screenW,0,screenW-frostWidth,0);
                frostGrad4.addColorStop(0,`rgba(150,200,255,${frostAlpha})`);
                frostGrad4.addColorStop(1,'rgba(150,200,255,0)');
                ctx.fillStyle=frostGrad4;ctx.fillRect(screenW-frostWidth,0,frostWidth,screenH);
                ctx.restore();
            }
        }

        // 低血量红色脉冲光晕（HP<30%时）
        if(hP<0.3){
            const dmgIntensity=(0.3-hP)/0.3;
            const pulse2=Math.sin(performance.now()/400)*0.5+0.5;
            const redAlpha=dmgIntensity*(0.08+pulse2*0.08);

            const redGrad=ctx.createRadialGradient(screenW/2,screenH/2,screenW*0.15,screenW/2,screenH/2,screenW*0.65);
            redGrad.addColorStop(0,'rgba(0,0,0,0)');
            redGrad.addColorStop(0.5,'rgba(0,0,0,0)');
            redGrad.addColorStop(0.85,`rgba(200,30,30,${redAlpha*0.6})`);
            redGrad.addColorStop(1,`rgba(180,0,0,${redAlpha})`);
            ctx.fillStyle=redGrad;
            ctx.fillRect(0,0,screenW,screenH);
        }
    }

    drawUI();

    // 等级已整合到其他UI中，不再单独显示

    // 阶段过渡动画
    if(phaseTransition>0){
        const alpha=Math.min(phaseTransition*0.3,0.6);
        ctx.fillStyle=`rgba(255,215,0,${alpha*0.08})`;ctx.fillRect(0,0,screenW,screenH);
        ctx.strokeStyle=`rgba(255,215,0,${alpha})`;ctx.lineWidth=3;
        const expandR=CONFIG.HOME_RADIUS*(1+Math.sin(performance.now()/300)*0.05);
        const hx=CONFIG.HOME_X-camera.x,hy=(CONFIG.HOME_Y-camera.y)*ISO.Y_SCALE;
        ctx.beginPath();ctx.ellipse(hx,hy,expandR,expandR*ISO.Y_SCALE,0,0,Math.PI*2);ctx.stroke();
    }

    // 扩展提示
    if(expandNoticeTimer>0){
        ctx.save();
        ctx.textAlign='center';
        const noticeAlpha=Math.min(expandNoticeTimer,1);
        ctx.globalAlpha=noticeAlpha;
        ctx.fillStyle='rgba(10,15,30,0.8)';roundRect(ctx,screenW/2-200,screenH*0.3-20,400,50,12);ctx.fill();
        ctx.strokeStyle='#FFD700';ctx.lineWidth=2;roundRect(ctx,screenW/2-200,screenH*0.3-20,400,50,12);ctx.stroke();
        ctx.fillStyle='#FFD700';ctx.font='bold 18px "Segoe UI",Arial';
        ctx.fillText(expandNotice,screenW/2,screenH*0.3+12);
        ctx.globalAlpha=1;
        ctx.restore();
    }

    if(gameState==='over')drawGameOver();
    if(gameState==='victory')drawVictory();

    // Buff选择UI（最顶层）
    drawBuffSelection();
}

function endGame(){gameState='over';}
function restartGame(){CONFIG.MAP_WIDTH=2000;CONFIG.MAP_HEIGHT=2000;CONFIG.HOME_X=1000;CONFIG.HOME_Y=1000;CONFIG.HOME_RADIUS=240;CONFIG.PLAYER_ATK_CD=0.5;resourceDeposits=[];window._guardianEnemies=[];buffSelectionActive=false;buffOptions=[];selectedBuff=null;buffNotifyTimer=0;_buffCardRects=[];_buffHoverIdx=-1;enemyCamps=[];raidWarning=0;raidWarningText='';siegeWaveTotalEnemies=0;siegeWaveKilledEnemies=0;_waveRewardGiven=false;homeHitFlash=0;homeHitWarningText='';homeHitWarningTimer=0;workers=[];generateMap();spawnEntities();resourceRespawnTimer=0;enemyRespawnTimer=0;gameState='playing';}

function init(){
    canvas=document.getElementById('gameCanvas');ctx=canvas.getContext('2d');
    resizeCanvas();generateAllSprites();initSnowflakes();setupInput();
    let progress=0;const loadBar=document.getElementById('loadingBar');
    const li=setInterval(()=>{progress+=randRange(5,15);if(progress>100)progress=100;loadBar.style.width=progress+'%';
        if(progress>=100){clearInterval(li);document.getElementById('startBtn').style.display='block';}},200);
    requestAnimationFrame(gameLoop);
}
function startGame(){document.getElementById('loading').style.opacity='0';setTimeout(()=>document.getElementById('loading').style.display='none',500);generateMap();spawnEntities();gameState='playing';}
window.startGame=startGame;

function resizeCanvas(){
    dpr=window.devicePixelRatio||1;const w=window.innerWidth,h=window.innerHeight;
    if(canvas.width!==w*dpr||canvas.height!==h*dpr){canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);screenW=w;screenH=h;initSnowflakes();}
}

function setupInput(){
    window.addEventListener('keydown',e=>{input.keys[e.code]=true;});
    window.addEventListener('keyup',e=>input.keys[e.code]=false);
    canvas.addEventListener('touchstart',e=>{e.preventDefault();const t=e.touches[0],r=canvas.getBoundingClientRect();const tx=t.clientX-r.left,ty=t.clientY-r.top;
        // ★ buff选择界面时，全屏点击都当作tap（不启动摇杆）★
        if(buffSelectionActive && !selectedBuff){input.tapX=tx;input.tapY=ty;input.tapped=true;}
        else if(tx<screenW*0.4){input.joystick.active=true;input.joystick.startX=tx;input.joystick.startY=ty;input.joystick.dx=0;input.joystick.dy=0;input.touchId=t.identifier;}else{input.tapX=tx;input.tapY=ty;input.tapped=true;}},{passive:false});
    canvas.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.touches){if(t.identifier===input.touchId&&input.joystick.active){const r=canvas.getBoundingClientRect();let dx=t.clientX-r.left-input.joystick.startX,dy=t.clientY-r.top-input.joystick.startY;const l=Math.hypot(dx,dy);if(l>CONFIG.JOYSTICK_RADIUS){dx=dx/l*CONFIG.JOYSTICK_RADIUS;dy=dy/l*CONFIG.JOYSTICK_RADIUS;}input.joystick.dx=dx;input.joystick.dy=dy;}}},{passive:false});
    canvas.addEventListener('touchend',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.identifier===input.touchId){input.joystick.active=false;input.joystick.dx=0;input.joystick.dy=0;input.touchId=null;}}},{passive:false});
    canvas.addEventListener('mousedown',e=>{const r=canvas.getBoundingClientRect();const mx=e.clientX-r.left,my=e.clientY-r.top;
        // ★ buff选择界面时，全屏点击都当作tap ★
        if(buffSelectionActive && !selectedBuff){input.tapX=mx;input.tapY=my;input.tapped=true;}
        else if(mx<screenW*0.3&&my>screenH*0.5){input.joystick.active=true;input.joystick.startX=mx;input.joystick.startY=my;input.joystick.dx=0;input.joystick.dy=0;input.mouseDown=true;}else{input.tapX=mx;input.tapY=my;input.tapped=true;}});
    canvas.addEventListener('mousemove',e=>{if(input.mouseDown&&input.joystick.active){const r=canvas.getBoundingClientRect();let dx=e.clientX-r.left-input.joystick.startX,dy=e.clientY-r.top-input.joystick.startY;const l=Math.hypot(dx,dy);if(l>CONFIG.JOYSTICK_RADIUS){dx=dx/l*CONFIG.JOYSTICK_RADIUS;dy=dy/l*CONFIG.JOYSTICK_RADIUS;}input.joystick.dx=dx;input.joystick.dy=dy;}
        // buff选项卡悬停检测
        if(buffSelectionActive && !selectedBuff && _buffCardRects.length > 0){
            const r2=canvas.getBoundingClientRect();const mx2=e.clientX-r2.left,my2=e.clientY-r2.top;
            _buffHoverIdx=-1;
            for(let i=0;i<_buffCardRects.length;i++){const rc=_buffCardRects[i];if(mx2>=rc.x&&mx2<=rc.x+rc.w&&my2>=rc.y&&my2<=rc.y+rc.h){_buffHoverIdx=i;break;}}
        }
    });
    canvas.addEventListener('mouseup',()=>{input.joystick.active=false;input.joystick.dx=0;input.joystick.dy=0;input.mouseDown=false;});
}

window.addEventListener('load',init);
window.addEventListener('resize',()=>resizeCanvas());
