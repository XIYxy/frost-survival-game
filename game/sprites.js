// ============================================================
// 精灵图生成系统 — 升级版像素艺术（冰雪家园）
// ============================================================

const SPRITES = {};

function createCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
}

function generateAllSprites() {
    generatePlayerSprites();
    generateTreeSprites();
    generateStoneSprite();
    generateCoalSprite();
    generateIronSprite();
    generateCrystalSprite();
    generateAnimalSprites();
    generateEnemySprites();
    generateBuildingSprites();
    generateGroundTiles();
    generateDecorationSprites();
    generateUISprites();
    generateHomeSprites();
}

// ---- 玩家精灵 (4方向*4帧) - 渐变立体 ----
function generatePlayerSprites() {
    const frames = [];
    const dirs = ['down', 'left', 'right', 'up'];
    const s = 3;

    dirs.forEach((dir) => {
        for (let frame = 0; frame < 4; frame++) {
            const c = createCanvas(16 * s, 22 * s);
            const cx = c.getContext('2d');
            const px = (x, y, col) => { cx.fillStyle = col; cx.fillRect(x*s, y*s, s, s); };
            const rect = (x, y, w, h, col) => { cx.fillStyle = col; cx.fillRect(x*s, y*s, w*s, h*s); };

            // 毛帽 - 渐变
            const hatGrad = cx.createLinearGradient(4*s,0,4*s,5*s);
            hatGrad.addColorStop(0,'#D4722A'); hatGrad.addColorStop(0.4,'#B85A1A'); hatGrad.addColorStop(1,'#7A3510');
            cx.fillStyle = hatGrad; cx.fillRect(4*s,0,8*s,4*s);
            rect(3,3,10,1,'#8B4513');
            // 毛球
            cx.fillStyle='#FFF8E8'; cx.beginPath(); cx.arc(8*s,0.5*s,2.2*s,0,Math.PI*2); cx.fill();
            cx.fillStyle='#F0E8D8'; cx.beginPath(); cx.arc(7.5*s,0.8*s,1.3*s,0,Math.PI*2); cx.fill();
            // 毛边
            rect(3,4,10,1,'#F5F0E0');
            px(5,4,'#EDE0D0'); px(8,4,'#EDE0D0'); px(11,4,'#EDE0D0');

            // 脸 - 高光
            const skin = '#FFD5A8', skinH = '#FFE4C4', skinD = '#E8B888';
            rect(4,5,8,4,skin);
            rect(5,5,6,1,skinH);
            px(4,8,skinD); px(11,8,skinD);
            if (dir !== 'up') {
                const eL = dir==='left'?5:6, eR = dir==='left'?8:(dir==='right'?10:9);
                // 眼白
                px(eL,6,'#FFF'); px(eR,6,'#FFF');
                // 瞳孔
                px(eL,6,'#2A2A50'); px(eR,6,'#2A2A50');
                // 眉毛
                rect(eL-1,5,2,1,'#5A3A2A'); rect(eR-1,5,2,1,'#5A3A2A');
                // 腮红
                px(5,7,'#FFB0A0'); px(10,7,'#FFB0A0');
                // 嘴
                px(7,8,'#D08070'); px(8,8,'#C87060');
            } else {
                rect(4,5,8,4,'#8B4513'); rect(5,5,6,2,'#A05530');
            }

            // 围巾 - 渐变
            if (dir !== 'up') {
                const sg = cx.createLinearGradient(5*s,8*s,5*s,10*s);
                sg.addColorStop(0,'#E83030'); sg.addColorStop(1,'#AA1818');
                cx.fillStyle=sg; cx.fillRect(5*s,8*s,6*s,2*s);
                if(dir==='down') { rect(11,9,1,3,'#CC2222'); rect(11,11,2,2,'#AA1818'); }
            }

            // 冬衣 - 渐变
            const coatGrad = cx.createLinearGradient(3*s,9*s,3*s,15*s);
            coatGrad.addColorStop(0,'#4080C8'); coatGrad.addColorStop(0.4,'#3068B0'); coatGrad.addColorStop(1,'#1E3A6A');
            cx.fillStyle=coatGrad; cx.fillRect(3*s,9*s,10*s,6*s);
            // 衣领高光
            rect(4,9,8,1,'#5090D0');
            if (dir==='down') {
                px(7,10,'#FFD700'); px(7,12,'#FFD700');
                rect(3,13,10,1,'#654321'); px(7,13,'#FFD700');
                rect(7,10,1,4,'#233A5A');
            }

            // 手臂+手套
            const ao = (frame===1||frame===3)?1:0;
            cx.fillStyle=coatGrad;
            cx.fillRect(1*s,(10-ao)*s,2*s,4*s); cx.fillRect(13*s,(10+ao)*s,2*s,4*s);
            rect(1,13-ao,2,1,'#345CA0'); rect(13,13+ao,2,1,'#345CA0');
            rect(1,14-ao,2,1,'#A02020'); rect(13,14+ao,2,1,'#A02020');

            // 腿+靴子
            const lo1=(frame===0||frame===2)?0:(frame===1?1:-1), lo2=-lo1;
            const pantGrad = cx.createLinearGradient(4*s,15*s,4*s,18*s);
            pantGrad.addColorStop(0,'#4A4A68'); pantGrad.addColorStop(1,'#3A3A50');
            cx.fillStyle=pantGrad;
            cx.fillRect(4*s,15*s,3*s,(3+lo1)*s); cx.fillRect(9*s,15*s,3*s,(3+lo2)*s);
            // 靴子
            const bootGrad = cx.createLinearGradient(3*s,18*s,3*s,20*s);
            bootGrad.addColorStop(0,'#5A3510'); bootGrad.addColorStop(1,'#3A2008');
            cx.fillStyle=bootGrad;
            cx.fillRect(3*s,(18+Math.max(lo1,0))*s,4*s,2*s); cx.fillRect(9*s,(18+Math.max(lo2,0))*s,4*s,2*s);
            rect(4,18+Math.max(lo1,0),2,1,'#6A4520'); rect(10,18+Math.max(lo2,0),2,1,'#6A4520');

            frames.push(c);
        }
    });
    SPRITES.player = frames;
}

// ---- 雪松树 (3种变体) - 渐变立体 ----
function generateTreeSprites() {
    SPRITES.trees = [];
    const leafSets = [
        { base:'#185818', mid:'#268028', light:'#38A838', top:'#50C850', trunk:'#5C3A1E', trunkL:'#7A5030' },
        { base:'#0C4A28', mid:'#188838', light:'#28AA48', top:'#38C858', trunk:'#6B4226', trunkL:'#8A5838' },
        { base:'#184018', mid:'#286828', light:'#389838', top:'#48B848', trunk:'#4A2E14', trunkL:'#624020' },
    ];
    for (let v = 0; v < 3; v++) {
        const s=2, W=28*s, H=40*s;
        const c = createCanvas(W, H), cx = c.getContext('2d');
        const lc = leafSets[v];

        // 树干 - 渐变圆柱
        const tg = cx.createLinearGradient(11*s,28*s,16*s,28*s);
        tg.addColorStop(0, lc.trunk); tg.addColorStop(0.4, lc.trunkL); tg.addColorStop(1, lc.trunk);
        cx.fillStyle = tg; cx.fillRect(12*s,28*s,4*s,12*s);
        // 树根
        cx.fillStyle = lc.trunk;
        cx.fillRect(10*s,38*s,2*s,2*s); cx.fillRect(16*s,38*s,2*s,2*s); cx.fillRect(11*s,39*s,6*s,s);

        // 底层树冠 - 渐变三角
        const bg = cx.createRadialGradient(14*s,23*s,s,14*s,24*s,10*s);
        bg.addColorStop(0,lc.mid); bg.addColorStop(0.6,lc.base); bg.addColorStop(1,'rgba(0,40,0,0)');
        cx.fillStyle = bg;
        cx.beginPath(); cx.moveTo(14*s,19*s); cx.lineTo(4*s,29*s); cx.lineTo(24*s,29*s); cx.closePath(); cx.fill();
        // 中层树冠
        const mg = cx.createRadialGradient(14*s,16*s,s,14*s,17*s,8*s);
        mg.addColorStop(0,lc.light); mg.addColorStop(0.5,lc.mid); mg.addColorStop(1,lc.base);
        cx.fillStyle = mg;
        cx.beginPath(); cx.moveTo(14*s,12*s); cx.lineTo(6*s,22*s); cx.lineTo(22*s,22*s); cx.closePath(); cx.fill();
        // 顶层树冠
        const ug = cx.createRadialGradient(14*s,10*s,0,14*s,11*s,6*s);
        ug.addColorStop(0,lc.top); ug.addColorStop(0.5,lc.light); ug.addColorStop(1,lc.mid);
        cx.fillStyle = ug;
        cx.beginPath(); cx.moveTo(14*s,5*s); cx.lineTo(8*s,14*s); cx.lineTo(20*s,14*s); cx.closePath(); cx.fill();

        // 积雪 - 柔和椭圆
        cx.fillStyle = '#F8FCFF';
        cx.beginPath(); cx.ellipse(14*s,5.5*s,2.5*s,1.2*s,0,0,Math.PI*2); cx.fill();
        cx.fillStyle = '#EEF4FA';
        cx.beginPath(); cx.ellipse(10*s,13*s,3*s,1.2*s,-0.2,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(18*s,13*s,3*s,1.2*s,0.2,0,Math.PI*2); cx.fill();
        cx.fillStyle = '#E8F0F8';
        cx.beginPath(); cx.ellipse(7*s,20*s,3.5*s,1.3*s,-0.15,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(21*s,20*s,3.5*s,1.3*s,0.15,0,Math.PI*2); cx.fill();
        // 冰棱
        cx.fillStyle = '#D0E4F4';
        cx.beginPath(); cx.moveTo(9*s,21*s); cx.lineTo(9.3*s,23*s); cx.lineTo(8.7*s,23*s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(19*s,21*s); cx.lineTo(19.3*s,23*s); cx.lineTo(18.7*s,23*s); cx.closePath(); cx.fill();
        // 闪光点
        cx.fillStyle = 'rgba(255,255,255,0.5)';
        for(let i=0;i<5;i++){
            cx.beginPath(); cx.arc((8+Math.random()*12)*s,(8+Math.random()*18)*s,s*0.6,0,Math.PI*2); cx.fill();
        }

        SPRITES.trees.push(c);
    }
}

// ---- 石头 (2种) - 渐变立体 ----
function generateStoneSprite() {
    SPRITES.stones = [];
    for (let v=0; v<2; v++) {
        const s=3, W=14*s, H=12*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');
        const base=v?'#6E7A84':'#7E8A94', light=v?'#9AA8B4':'#A8B4BE', dark=v?'#4E5A64':'#5E6A74';

        // 主体 - 渐变椭圆
        const sg = cx.createRadialGradient(5.5*s,4.5*s,s,7*s,6*s,7*s);
        sg.addColorStop(0,light); sg.addColorStop(0.5,base); sg.addColorStop(1,dark);
        cx.fillStyle = sg;
        cx.beginPath(); cx.ellipse(7*s,6.5*s,5.5*s,4*s,0,0,Math.PI*2); cx.fill();
        cx.strokeStyle = dark; cx.lineWidth = s*0.4; cx.stroke();
        // 高光
        cx.fillStyle = 'rgba(255,255,255,0.22)';
        cx.beginPath(); cx.ellipse(5.5*s,4.5*s,2.5*s,1.5*s,-0.3,0,Math.PI*2); cx.fill();
        // 纹理裂痕
        cx.strokeStyle='rgba(0,0,0,0.1)'; cx.lineWidth=s*0.3;
        cx.beginPath(); cx.moveTo(5*s,5*s); cx.lineTo(7*s,7*s); cx.stroke();
        cx.beginPath(); cx.moveTo(8*s,4*s); cx.lineTo(9*s,6*s); cx.stroke();
        // 苔藓
        if(v===0){
            cx.fillStyle='#6A8A5A'; cx.beginPath(); cx.arc(5*s,8*s,1.2*s,0,Math.PI*2); cx.fill();
            cx.fillStyle='#5A7A4A'; cx.beginPath(); cx.arc(6*s,8.5*s,0.8*s,0,Math.PI*2); cx.fill();
        }
        // 积雪帽
        cx.fillStyle='#F0F6FC';
        cx.beginPath(); cx.ellipse(7*s,3*s,4*s,1.8*s,0,Math.PI,Math.PI*2); cx.fill();
        cx.fillStyle='#E8F0F8';
        cx.beginPath(); cx.ellipse(6*s,3.2*s,2.5*s,s,-0.1,Math.PI,Math.PI*2); cx.fill();

        SPRITES.stones.push(c);
    }
}

// ---- 煤炭 - 发光余烬渐变 ----
function generateCoalSprite() {
    const s=3, W=12*s, H=10*s;
    const c = createCanvas(W,H), cx = c.getContext('2d');

    // 底层发光光晕
    const glow = cx.createRadialGradient(6*s,5*s,s,6*s,5*s,5*s);
    glow.addColorStop(0,'rgba(255,100,0,0.2)'); glow.addColorStop(0.5,'rgba(255,60,0,0.08)'); glow.addColorStop(1,'rgba(0,0,0,0)');
    cx.fillStyle = glow; cx.fillRect(0,0,W,H);

    // 煤堆主体 - 渐变
    const cg = cx.createRadialGradient(5*s,4*s,0.5*s,6*s,5*s,5*s);
    cg.addColorStop(0,'#3A3A3A'); cg.addColorStop(0.5,'#252525'); cg.addColorStop(1,'#1A1A1A');
    cx.fillStyle = cg;
    cx.beginPath(); cx.ellipse(6*s,5.5*s,4.5*s,3.5*s,0,0,Math.PI*2); cx.fill();
    // 凸起块
    cx.fillStyle = '#333';
    cx.beginPath(); cx.ellipse(4.5*s,4*s,2*s,1.8*s,-0.3,0,Math.PI*2); cx.fill();
    cx.fillStyle = '#2A2A2A';
    cx.beginPath(); cx.ellipse(7.5*s,4.5*s,2.2*s,2*s,0.2,0,Math.PI*2); cx.fill();
    // 高光
    cx.fillStyle = 'rgba(255,255,255,0.06)';
    cx.beginPath(); cx.ellipse(5*s,3.5*s,1.5*s,s,-0.2,0,Math.PI*2); cx.fill();
    // 发光余烬
    [[4,3.5,'#FF6600'],[7,3,'#FF8800'],[5,5.5,'#FF4400'],[6,4.5,'#FFAA00'],[3.5,4.5,'#FF5500']].forEach(([ex,ey,ec])=>{
        cx.fillStyle=ec; cx.beginPath(); cx.arc(ex*s,ey*s,s*0.6,0,Math.PI*2); cx.fill();
        cx.globalAlpha=0.15; cx.fillStyle=ec; cx.beginPath(); cx.arc(ex*s,ey*s,s*1.5,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
    });

    SPRITES.coal = c;
}

// ---- 铁矿 - 金属渐变 ----
function generateIronSprite() {
    const s=3, W=14*s, H=12*s;
    const c = createCanvas(W,H), cx = c.getContext('2d');

    // 主体 - 不规则多边形渐变
    const ig = cx.createRadialGradient(5.5*s,4.5*s,s,7*s,6*s,6*s);
    ig.addColorStop(0,'#8A9AAA'); ig.addColorStop(0.4,'#6A7A8A'); ig.addColorStop(0.8,'#5A6A7A'); ig.addColorStop(1,'#3A4A5A');
    cx.fillStyle = ig;
    cx.beginPath(); cx.moveTo(4*s,3*s); cx.lineTo(10*s,2*s); cx.lineTo(12*s,5*s); cx.lineTo(11*s,8*s); cx.lineTo(4*s,9*s); cx.lineTo(2*s,5*s); cx.closePath();
    cx.fill(); cx.strokeStyle='#4A5A6A'; cx.lineWidth=s*0.4; cx.stroke();
    // 金属闪光
    cx.fillStyle='#AABBCC'; cx.beginPath(); cx.ellipse(6*s,5*s,1.5*s,0.5*s,0.5,0,Math.PI*2); cx.fill();
    cx.fillStyle='#99AABB'; cx.beginPath(); cx.ellipse(9*s,4.5*s,s,0.4*s,-0.3,0,Math.PI*2); cx.fill();
    // 高光
    cx.fillStyle='rgba(255,255,255,0.18)'; cx.beginPath(); cx.ellipse(5*s,3.5*s,2*s,s,-0.2,0,Math.PI*2); cx.fill();
    // 锈色
    cx.fillStyle='rgba(160,80,40,0.25)'; cx.beginPath(); cx.arc(8*s,7*s,1.2*s,0,Math.PI*2); cx.fill();
    // 积雪
    cx.fillStyle='#EEF4FA'; cx.beginPath(); cx.ellipse(7*s,2.5*s,3.5*s,1.2*s,0,Math.PI,Math.PI*2); cx.fill();

    SPRITES.iron = c;
}

// ---- 水晶 - 渐变宝石 ----
function generateCrystalSprite() {
    const s=3, W=12*s, H=14*s;
    const c = createCanvas(W,H), cx = c.getContext('2d');

    // 光晕
    const glow = cx.createRadialGradient(6*s,8*s,0,6*s,8*s,6*s);
    glow.addColorStop(0,'rgba(180,100,255,0.18)'); glow.addColorStop(0.5,'rgba(140,60,220,0.08)'); glow.addColorStop(1,'rgba(0,0,0,0)');
    cx.fillStyle=glow; cx.fillRect(0,0,W,H);

    // 基座
    cx.fillStyle='#4A3A5A'; cx.beginPath(); cx.ellipse(6*s,11.5*s,4*s,1.5*s,0,0,Math.PI*2); cx.fill();

    // 主水晶 - 渐变六棱
    const cg = cx.createLinearGradient(4*s,2*s,8*s,11*s);
    cg.addColorStop(0,'#CC88FF'); cg.addColorStop(0.3,'#AA66DD'); cg.addColorStop(0.6,'#9955CC'); cg.addColorStop(1,'#7744AA');
    cx.fillStyle = cg;
    cx.beginPath(); cx.moveTo(6*s,2*s); cx.lineTo(8.5*s,4*s); cx.lineTo(8*s,10*s); cx.lineTo(6*s,11*s); cx.lineTo(4*s,10*s); cx.lineTo(3.5*s,4*s); cx.closePath();
    cx.fill(); cx.strokeStyle='#8844BB'; cx.lineWidth=s*0.3; cx.stroke();
    // 高光面
    cx.fillStyle='rgba(255,255,255,0.22)';
    cx.beginPath(); cx.moveTo(6*s,2.5*s); cx.lineTo(4*s,4.5*s); cx.lineTo(4.5*s,9*s); cx.lineTo(6*s,10*s); cx.closePath(); cx.fill();
    // 小水晶
    cx.fillStyle='#AA66DD';
    cx.beginPath(); cx.moveTo(2.5*s,6*s); cx.lineTo(3.5*s,5*s); cx.lineTo(4*s,9*s); cx.lineTo(2*s,10*s); cx.closePath(); cx.fill();
    cx.fillStyle='#9955CC';
    cx.beginPath(); cx.moveTo(9.5*s,5.5*s); cx.lineTo(10*s,4.5*s); cx.lineTo(10.5*s,8*s); cx.lineTo(8.5*s,9*s); cx.closePath(); cx.fill();
    // 闪光
    cx.fillStyle='#FFF'; cx.beginPath(); cx.arc(5.2*s,3.5*s,s*0.6,0,Math.PI*2); cx.fill();
    cx.fillStyle='#EEDDFF'; cx.beginPath(); cx.arc(3*s,6.5*s,s*0.4,0,Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(9.5*s,5.5*s,s*0.4,0,Math.PI*2); cx.fill();

    SPRITES.crystal = c;
}

// ---- 动物(鹿) 4帧 - 渐变圆润 ----
function generateAnimalSprites() {
    SPRITES.animals = [];
    for (let frame=0; frame<4; frame++) {
        const s=2, W=22*s, H=20*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');
        const body='#C49070', belly='#DCC0A0', dark='#8A6040', light='#D8B090';

        // 鹿角
        cx.strokeStyle=dark; cx.lineWidth=s*1.2;
        cx.beginPath(); cx.moveTo(14*s,3*s); cx.lineTo(15*s,s); cx.lineTo(16*s,0); cx.moveTo(15*s,1.5*s); cx.lineTo(17*s,s); cx.stroke();
        cx.beginPath(); cx.moveTo(12*s,3*s); cx.lineTo(11*s,s); cx.lineTo(10*s,0); cx.moveTo(11*s,1.5*s); cx.lineTo(9*s,s); cx.stroke();

        // 头部 - 渐变椭圆
        const hg = cx.createRadialGradient(15*s,4.5*s,0.5*s,15*s,5*s,3.5*s);
        hg.addColorStop(0,light); hg.addColorStop(1,body);
        cx.fillStyle=hg; cx.beginPath(); cx.ellipse(15*s,5*s,3.5*s,2.8*s,0,0,Math.PI*2); cx.fill();
        // 眼睛
        cx.fillStyle='#FFF'; cx.beginPath(); cx.arc(15.5*s,4.5*s,s*0.7,0,Math.PI*2); cx.fill();
        cx.fillStyle='#2A1A10'; cx.beginPath(); cx.arc(15.8*s,4.5*s,s*0.4,0,Math.PI*2); cx.fill();
        // 鼻
        cx.fillStyle='#5A3A20'; cx.beginPath(); cx.arc(17.5*s,5.5*s,s*0.5,0,Math.PI*2); cx.fill();
        // 耳
        cx.fillStyle=body; cx.beginPath(); cx.ellipse(12.5*s,3*s,s,1.5*s,-0.3,0,Math.PI*2); cx.fill();
        cx.fillStyle='#E8C0A0'; cx.beginPath(); cx.ellipse(12.5*s,3*s,0.5*s,0.8*s,-0.3,0,Math.PI*2); cx.fill();

        // 身体 - 渐变椭圆
        const bg = cx.createRadialGradient(10*s,8*s,s,10*s,9*s,7*s);
        bg.addColorStop(0,light); bg.addColorStop(0.5,body); bg.addColorStop(1,dark);
        cx.fillStyle=bg; cx.beginPath(); cx.ellipse(10*s,9*s,7*s,4*s,0,0,Math.PI*2); cx.fill();
        // 腹部
        cx.fillStyle=belly; cx.beginPath(); cx.ellipse(10*s,10*s,5*s,2.5*s,0,0,Math.PI*2); cx.fill();
        // 斑点
        cx.fillStyle='rgba(255,255,255,0.12)';
        for(let i=0;i<4;i++) { cx.beginPath(); cx.arc((7+i*2)*s,(7+Math.random())*s,s*0.5,0,Math.PI*2); cx.fill(); }

        // 腿
        const ly=frame%2===0?0:1, ly2=frame===1?1:(frame===3?-1:0);
        const lg = cx.createLinearGradient(0,12*s,0,17*s);
        lg.addColorStop(0,body); lg.addColorStop(1,dark);
        cx.fillStyle=lg;
        cx.fillRect(5*s,12*s,2*s,(4+ly)*s); cx.fillRect(13*s,12*s,2*s,(4-ly)*s);
        cx.fillRect(8*s,12*s,2*s,(4+ly2)*s); cx.fillRect(10*s,12*s,2*s,(4-ly2)*s);
        // 蹄
        cx.fillStyle='#3A2010';
        cx.fillRect(5*s,(16+ly)*s,2*s,s); cx.fillRect(13*s,(16-ly)*s,2*s,s);
        cx.fillRect(8*s,(16+ly2)*s,2*s,s); cx.fillRect(10*s,(16-ly2)*s,2*s,s);
        // 尾
        cx.fillStyle=belly; cx.beginPath(); cx.ellipse(3*s,8*s,1.5*s,s,-0.3,0,Math.PI*2); cx.fill();

        SPRITES.animals.push(c);
    }
}

// ---- 敌人(兽人) 4帧 - 渐变立体 ----
function generateEnemySprites() {
    SPRITES.enemies = [];
    for (let frame=0; frame<4; frame++) {
        const s=3, W=16*s, H=22*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 头盔 - 金属渐变
        const helmG = cx.createLinearGradient(4*s,0,4*s,4*s);
        helmG.addColorStop(0,'#A0A0A0'); helmG.addColorStop(0.4,'#8A8A8A'); helmG.addColorStop(1,'#6A6A6A');
        cx.fillStyle=helmG;
        cx.beginPath(); cx.moveTo(4*s,s); cx.lineTo(12*s,s);
        cx.arcTo(13*s,s,13*s,2*s,s); cx.lineTo(13*s,4*s);
        cx.lineTo(3*s,4*s); cx.lineTo(3*s,2*s);
        cx.arcTo(3*s,s,4*s,s,s); cx.closePath(); cx.fill();
        // 头盔顶脊
        cx.fillStyle='#B0B0B0'; cx.fillRect(6*s,0,4*s,s);
        // 角
        cx.fillStyle='#D8C070';
        cx.beginPath(); cx.moveTo(2*s,2*s); cx.lineTo(s,0); cx.lineTo(3*s,s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(14*s,2*s); cx.lineTo(15*s,0); cx.lineTo(13*s,s); cx.closePath(); cx.fill();
        // 护目缝
        cx.fillStyle='#2A2A2A'; cx.fillRect(5*s,2.5*s,6*s,s);

        // 脸 - 兽人绿皮渐变
        const faceG = cx.createRadialGradient(7*s,6*s,s,8*s,7*s,4*s);
        faceG.addColorStop(0,'#7A9A60'); faceG.addColorStop(0.6,'#6A8A50'); faceG.addColorStop(1,'#4A6A30');
        cx.fillStyle=faceG; cx.fillRect(4*s,4*s,8*s,5*s);
        // 发光红眼
        [[6,5.5],[9,5.5]].forEach(([ex,ey])=>{
            cx.fillStyle='#FF2200'; cx.beginPath(); cx.arc(ex*s,ey*s,s*0.6,0,Math.PI*2); cx.fill();
            cx.globalAlpha=0.2; cx.fillStyle='#FF0000'; cx.beginPath(); cx.arc(ex*s,ey*s,s*1.2,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
        });
        // 獠牙
        cx.fillStyle='#FFF';
        cx.beginPath(); cx.moveTo(5*s,8*s); cx.lineTo(5.5*s,9.5*s); cx.lineTo(6*s,8*s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(10*s,8*s); cx.lineTo(10.5*s,9.5*s); cx.lineTo(11*s,8*s); cx.closePath(); cx.fill();
        // 伤疤
        cx.strokeStyle='#4A6A30'; cx.lineWidth=s*0.3;
        cx.beginPath(); cx.moveTo(7*s,6*s); cx.lineTo(8.5*s,5*s); cx.stroke();

        // 身体铠甲 - 渐变
        const armorG = cx.createLinearGradient(3*s,9*s,3*s,15*s);
        armorG.addColorStop(0,'#6A4A3A'); armorG.addColorStop(0.5,'#5A3A2A'); armorG.addColorStop(1,'#4A2A1A');
        cx.fillStyle=armorG; cx.fillRect(3*s,9*s,10*s,6*s);
        // 胸甲板 - 金属感
        const chestG = cx.createLinearGradient(5*s,10*s,11*s,10*s);
        chestG.addColorStop(0,'#3A1A0A'); chestG.addColorStop(0.5,'#5A3A2A'); chestG.addColorStop(1,'#3A1A0A');
        cx.fillStyle=chestG; cx.fillRect(5*s,10*s,6*s,4*s);
        // 铆钉
        cx.fillStyle='#AA8844';
        cx.beginPath(); cx.arc(6*s,10.5*s,s*0.3,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(10*s,10.5*s,s*0.3,0,Math.PI*2); cx.fill();
        // 腰带 - 渐变
        const beltG = cx.createLinearGradient(3*s,13*s,3*s,14*s);
        beltG.addColorStop(0,'#7A5A30'); beltG.addColorStop(1,'#5A4020');
        cx.fillStyle=beltG; cx.fillRect(3*s,13*s,10*s,s);
        // 腰带扣
        cx.fillStyle='#CC9944'; cx.beginPath(); cx.arc(8*s,13.5*s,s*0.5,0,Math.PI*2); cx.fill();

        // 手臂+武器
        const ao=frame%2===0?0:1;
        cx.fillStyle=armorG;
        cx.fillRect(s,(10+ao)*s,2*s,5*s); cx.fillRect(13*s,(10-ao)*s,2*s,5*s);
        // 手 - 绿皮
        cx.fillStyle='#6A8A50'; cx.fillRect(s,(14+ao)*s,2*s,s); cx.fillRect(13*s,(14-ao)*s,2*s,s);
        // 斧头 - 渐变金属
        const axeG = cx.createLinearGradient(0,(9+ao)*s,2*s,(9+ao)*s);
        axeG.addColorStop(0,'#A0A0A0'); axeG.addColorStop(1,'#707070');
        cx.fillStyle='#654321'; cx.fillRect(0,(11+ao)*s,s,6*s); // 斧柄
        cx.fillStyle=axeG;
        cx.beginPath(); cx.moveTo(0,(10+ao)*s); cx.lineTo(2*s,(9+ao)*s); cx.lineTo(2*s,(11+ao)*s); cx.closePath(); cx.fill();

        // 腿 - 渐变
        const lo=frame===1||frame===3?1:0;
        const legG = cx.createLinearGradient(4*s,15*s,4*s,20*s);
        legG.addColorStop(0,'#4A3020'); legG.addColorStop(1,'#2A1A0A');
        cx.fillStyle=legG;
        cx.fillRect(4*s,15*s,3*s,(4+lo)*s); cx.fillRect(9*s,15*s,3*s,(4-lo)*s);
        // 靴子 - 渐变
        const bootG = cx.createLinearGradient(3*s,(19+lo)*s,3*s,(21+lo)*s);
        bootG.addColorStop(0,'#3A2A1A'); bootG.addColorStop(1,'#1A0A00');
        cx.fillStyle=bootG;
        cx.fillRect(3*s,(19+lo)*s,4*s,2*s); cx.fillRect(9*s,(19-lo)*s,4*s,2*s);
        // 靴口
        cx.fillStyle='#4A3A2A'; cx.fillRect(4*s,(19+lo)*s,2*s,0.5*s); cx.fillRect(10*s,(19-lo)*s,2*s,0.5*s);

        SPRITES.enemies.push(c);
    }

    // 狼 精灵 4帧 - 渐变立体
    SPRITES.wolves = [];
    for (let frame=0; frame<4; frame++) {
        const s=2, W=24*s, H=18*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        const fur = '#5A5A6A', furL = '#7A7A8A', furD = '#3A3A4A';

        // 身体 - 渐变椭圆
        const bodyG = cx.createRadialGradient(11*s,7*s,s,11*s,8*s,7*s);
        bodyG.addColorStop(0,furL); bodyG.addColorStop(0.5,fur); bodyG.addColorStop(1,furD);
        cx.fillStyle=bodyG; cx.beginPath(); cx.ellipse(11*s,8*s,7*s,3.5*s,0,0,Math.PI*2); cx.fill();
        // 腹部浅色
        cx.fillStyle='rgba(140,140,160,0.3)';
        cx.beginPath(); cx.ellipse(11*s,9.5*s,5*s,2*s,0,0,Math.PI*2); cx.fill();
        // 背部深色
        cx.fillStyle='rgba(40,40,50,0.2)';
        cx.beginPath(); cx.ellipse(11*s,6.5*s,5*s,1.5*s,0,0,Math.PI*2); cx.fill();

        // 头 - 渐变
        const headG = cx.createRadialGradient(19*s,4*s,0.5*s,19*s,5*s,4*s);
        headG.addColorStop(0,furL); headG.addColorStop(0.6,fur); headG.addColorStop(1,furD);
        cx.fillStyle=headG; cx.beginPath(); cx.ellipse(19*s,5*s,4*s,3*s,0,0,Math.PI*2); cx.fill();
        // 嘴巴
        cx.fillStyle=furD;
        cx.beginPath(); cx.moveTo(22*s,4*s); cx.lineTo(24*s,5*s); cx.lineTo(22*s,7*s); cx.closePath(); cx.fill();
        // 眼睛 - 发光
        cx.fillStyle='#FF3300'; cx.beginPath(); cx.arc(19.5*s,4*s,s*0.5,0,Math.PI*2); cx.fill();
        cx.globalAlpha=0.15; cx.fillStyle='#FF0000'; cx.beginPath(); cx.arc(19.5*s,4*s,s*1.2,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
        // 牙齿
        cx.fillStyle='#FFF';
        cx.beginPath(); cx.moveTo(22.5*s,5.5*s); cx.lineTo(23*s,6*s); cx.lineTo(22*s,6*s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(23*s,5*s); cx.lineTo(23.5*s,5.5*s); cx.lineTo(22.5*s,5.5*s); cx.closePath(); cx.fill();
        // 耳朵 - 尖
        cx.fillStyle=fur;
        cx.beginPath(); cx.moveTo(18*s,2*s); cx.lineTo(19*s,0); cx.lineTo(20*s,2*s); cx.closePath(); cx.fill();
        cx.fillStyle=furL;
        cx.beginPath(); cx.moveTo(18.5*s,2*s); cx.lineTo(19*s,0.5*s); cx.lineTo(19.5*s,2*s); cx.closePath(); cx.fill();

        // 尾巴 - 蓬松渐变
        const tailG = cx.createRadialGradient(2*s,4*s,0,2*s,4*s,3*s);
        tailG.addColorStop(0,furL); tailG.addColorStop(0.5,fur); tailG.addColorStop(1,furD);
        cx.fillStyle=tailG; cx.beginPath(); cx.ellipse(2*s,4*s,3*s,2*s,-0.3,0,Math.PI*2); cx.fill();

        // 腿 - 渐变
        const ly = frame%2===0?0:1;
        const ly2 = frame===1?1:(frame===3?-1:0);
        const legG = cx.createLinearGradient(0,11*s,0,15*s);
        legG.addColorStop(0,fur); legG.addColorStop(1,furD);
        cx.fillStyle=legG;
        cx.fillRect(7*s,11*s,2*s,(3+ly)*s); cx.fillRect(15*s,11*s,2*s,(3-ly)*s);
        cx.fillRect(10*s,11*s,2*s,(3+ly2)*s); cx.fillRect(13*s,11*s,2*s,(3-ly2)*s);
        // 爪子
        cx.fillStyle='#2A2A3A';
        cx.fillRect(7*s,(14+ly)*s,2*s,s); cx.fillRect(15*s,(14-ly)*s,2*s,s);
        cx.fillRect(10*s,(14+ly2)*s,2*s,s); cx.fillRect(13*s,(14-ly2)*s,2*s,s);

        SPRITES.wolves.push(c);
    }

    // 精英敌人 - 渐变重甲守卫
    SPRITES.eliteEnemies = [];
    for (let frame=0; frame<4; frame++) {
        const s=3, W=18*s, H=24*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 头盔 - 华丽渐变
        const helmG = cx.createLinearGradient(4*s,0,4*s,4*s);
        helmG.addColorStop(0,'#909090'); helmG.addColorStop(0.4,'#707070'); helmG.addColorStop(1,'#505050');
        cx.fillStyle=helmG;
        cx.beginPath(); cx.moveTo(5*s,0); cx.lineTo(13*s,0);
        cx.arcTo(14*s,0,14*s,s,s); cx.lineTo(14*s,4*s);
        cx.lineTo(4*s,4*s); cx.lineTo(4*s,s);
        cx.arcTo(4*s,0,5*s,0,s); cx.closePath(); cx.fill();
        // 金角冠
        cx.fillStyle='#E8B850';
        cx.beginPath(); cx.moveTo(3*s,s); cx.lineTo(s,0); cx.lineTo(3*s,2*s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(15*s,s); cx.lineTo(17*s,0); cx.lineTo(15*s,2*s); cx.closePath(); cx.fill();
        // 金角高光
        cx.fillStyle='#FFD860';
        cx.beginPath(); cx.moveTo(2*s,0.5*s); cx.lineTo(s,0); cx.lineTo(2.5*s,s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(16*s,0.5*s); cx.lineTo(17*s,0); cx.lineTo(15.5*s,s); cx.closePath(); cx.fill();
        // 红色头顶羽毛
        cx.fillStyle='#DD2222';
        cx.beginPath(); cx.moveTo(7*s,0); cx.lineTo(9*s,-s); cx.lineTo(11*s,0); cx.closePath(); cx.fill();
        cx.fillStyle='#FF4444'; cx.fillRect(8*s,0,2*s,0.5*s);

        // 脸 - 更大更凶渐变
        const faceG = cx.createRadialGradient(8.5*s,7*s,s,9*s,7.5*s,5*s);
        faceG.addColorStop(0,'#6A8A50'); faceG.addColorStop(0.6,'#5A7A40'); faceG.addColorStop(1,'#3A5A20');
        cx.fillStyle=faceG; cx.fillRect(4*s,4*s,10*s,6*s);
        // 发光眼 - 更强光效
        [[6.5,6],[11,6]].forEach(([ex,ey])=>{
            cx.fillStyle='#FF0000'; cx.beginPath(); cx.arc(ex*s,ey*s,s*0.7,0,Math.PI*2); cx.fill();
            cx.fillStyle='#FF4400'; cx.beginPath(); cx.arc((ex+0.2)*s,(ey-0.2)*s,s*0.3,0,Math.PI*2); cx.fill();
            cx.globalAlpha=0.25; cx.fillStyle='#FF0000'; cx.beginPath(); cx.arc(ex*s,ey*s,s*1.5,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
        });
        // 獠牙 - 更大
        cx.fillStyle='#FFF';
        cx.beginPath(); cx.moveTo(5*s,9*s); cx.lineTo(5.5*s,10.5*s); cx.lineTo(6.5*s,9*s); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(11.5*s,9*s); cx.lineTo(12*s,10.5*s); cx.lineTo(13*s,9*s); cx.closePath(); cx.fill();
        // 战纹
        cx.strokeStyle='#3A5A20'; cx.lineWidth=s*0.4;
        cx.beginPath(); cx.moveTo(7*s,7*s); cx.lineTo(8.5*s,8*s); cx.stroke();
        cx.beginPath(); cx.moveTo(10*s,7*s); cx.lineTo(11*s,8*s); cx.stroke();

        // 身体 - 重甲渐变
        const armorG = cx.createLinearGradient(3*s,10*s,3*s,17*s);
        armorG.addColorStop(0,'#5A4030'); armorG.addColorStop(0.5,'#4A3020'); armorG.addColorStop(1,'#3A2010');
        cx.fillStyle=armorG; cx.fillRect(3*s,10*s,12*s,7*s);
        // 铁甲板 - 金属渐变
        const plateG = cx.createLinearGradient(5*s,11*s,13*s,11*s);
        plateG.addColorStop(0,'#505050'); plateG.addColorStop(0.3,'#707070'); plateG.addColorStop(0.7,'#606060'); plateG.addColorStop(1,'#505050');
        cx.fillStyle=plateG; cx.fillRect(5*s,11*s,8*s,5*s);
        // 高光
        cx.fillStyle='rgba(255,255,255,0.08)'; cx.fillRect(6*s,11*s,3*s,4*s);
        // 铆钉
        cx.fillStyle='#909090';
        [[6,11.5],[12,11.5],[6,15],[12,15]].forEach(([rx,ry])=>{
            cx.beginPath(); cx.arc(rx*s,ry*s,s*0.3,0,Math.PI*2); cx.fill();
        });
        // 腰带 - 金色
        const beltG = cx.createLinearGradient(3*s,16*s,3*s,17*s);
        beltG.addColorStop(0,'#AA7A30'); beltG.addColorStop(1,'#7A5A20');
        cx.fillStyle=beltG; cx.fillRect(3*s,16*s,12*s,s);
        // 腰带宝石
        cx.fillStyle='#E8B850'; cx.beginPath(); cx.arc(9*s,16.5*s,s*0.5,0,Math.PI*2); cx.fill();
        cx.fillStyle='#FFD860'; cx.beginPath(); cx.arc(8.8*s,16.3*s,s*0.2,0,Math.PI*2); cx.fill();

        // 手臂 + 武器
        const ao=frame%2===0?0:1;
        cx.fillStyle=armorG;
        cx.fillRect(s,(11+ao)*s,2*s,5*s); cx.fillRect(15*s,(11-ao)*s,2*s,5*s);
        cx.fillStyle='#5A7A40'; cx.fillRect(s,(16+ao)*s,2*s,s); cx.fillRect(15*s,(16-ao)*s,2*s,s);
        // 大锤 - 渐变
        cx.fillStyle='#654321'; cx.fillRect(0,(10+ao)*s,s,8*s);
        const hamG = cx.createLinearGradient(0,(9+ao)*s,2*s,(9+ao)*s);
        hamG.addColorStop(0,'#909090'); hamG.addColorStop(0.5,'#A0A0A0'); hamG.addColorStop(1,'#707070');
        cx.fillStyle=hamG; cx.fillRect(0,(9+ao)*s,2*s,2*s);

        // 腿 - 渐变
        const lo=frame===1||frame===3?1:0;
        const legG = cx.createLinearGradient(4*s,17*s,4*s,22*s);
        legG.addColorStop(0,'#4A3020'); legG.addColorStop(1,'#2A1A0A');
        cx.fillStyle=legG;
        cx.fillRect(4*s,17*s,3*s,(4+lo)*s); cx.fillRect(11*s,17*s,3*s,(4-lo)*s);
        // 靴子
        const bootG = cx.createLinearGradient(3*s,(21+lo)*s,3*s,(23+lo)*s);
        bootG.addColorStop(0,'#3A2A1A'); bootG.addColorStop(1,'#1A0A00');
        cx.fillStyle=bootG;
        cx.fillRect(3*s,(21+lo)*s,4*s,2*s); cx.fillRect(11*s,(21-lo)*s,4*s,2*s);

        SPRITES.eliteEnemies.push(c);
    }
}

// ---- 建筑精灵 - 更精致 ----
function generateBuildingSprites() {
    // 火炉 - 渐变石砌
    {
        const s=2, W=30*s, H=30*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');
        const rect = (x,y,w,h,col) => { cx.fillStyle=col; cx.fillRect(x*s,y*s,w*s,h*s); };
        const px = (x,y,col) => { cx.fillStyle=col; cx.fillRect(x*s,y*s,s,s); };

        // 底座 - 石砌渐变
        const baseGrad = cx.createLinearGradient(2*s,20*s,2*s,30*s);
        baseGrad.addColorStop(0,'#787878'); baseGrad.addColorStop(0.5,'#686868'); baseGrad.addColorStop(1,'#505050');
        cx.fillStyle = baseGrad;
        cx.beginPath(); cx.moveTo(3*s,20*s); cx.lineTo(27*s,20*s);
        cx.arcTo(28*s,20*s,28*s,21*s,2*s); cx.lineTo(28*s,28*s);
        cx.arcTo(28*s,30*s,26*s,30*s,2*s); cx.lineTo(4*s,30*s);
        cx.arcTo(2*s,30*s,2*s,28*s,2*s); cx.lineTo(2*s,21*s);
        cx.arcTo(2*s,20*s,4*s,20*s,2*s); cx.closePath(); cx.fill();
        // 石块纹理
        cx.strokeStyle='rgba(0,0,0,0.08)'; cx.lineWidth=s*0.4;
        for(let i=0;i<3;i++){cx.beginPath();cx.moveTo((4+i*8)*s,20*s);cx.lineTo((4+i*8)*s,28*s);cx.stroke();}
        cx.beginPath();cx.moveTo(2*s,24*s);cx.lineTo(28*s,24*s);cx.stroke();
        // 烟囱
        cx.fillStyle='#888'; cx.fillRect(6*s,16*s,4*s,4*s); cx.fillRect(20*s,16*s,4*s,4*s);
        cx.fillStyle='#999'; cx.fillRect(6*s,15*s,4*s,s); cx.fillRect(20*s,15*s,4*s,s);
        // 炉口
        cx.fillStyle='#1A0A00';
        cx.beginPath(); cx.moveTo(10*s,19*s); cx.arcTo(21*s,19*s,21*s,20*s,2*s);
        cx.lineTo(21*s,26*s); cx.lineTo(9*s,26*s); cx.lineTo(9*s,20*s); cx.arcTo(9*s,19*s,10*s,19*s,2*s); cx.closePath(); cx.fill();
        // 火焰 - 渐变
        const fg = cx.createRadialGradient(15*s,16*s,0,15*s,18*s,6*s);
        fg.addColorStop(0,'#FFEE66'); fg.addColorStop(0.2,'#FFCC00'); fg.addColorStop(0.4,'#FF8800'); fg.addColorStop(0.7,'#FF4400'); fg.addColorStop(1,'rgba(255,0,0,0)');
        cx.fillStyle = fg;
        cx.beginPath(); cx.moveTo(10*s,22*s); cx.quadraticCurveTo(11*s,14*s,13*s,11*s); cx.quadraticCurveTo(15*s,9*s,15*s,10*s);
        cx.quadraticCurveTo(15*s,9*s,17*s,11*s); cx.quadraticCurveTo(19*s,14*s,20*s,22*s); cx.closePath(); cx.fill();
        // 温暖光晕
        cx.globalAlpha=0.12;
        const wg = cx.createRadialGradient(15*s,16*s,2*s,15*s,16*s,14*s);
        wg.addColorStop(0,'#FF8800'); wg.addColorStop(0.5,'#FF6600'); wg.addColorStop(1,'rgba(255,80,0,0)');
        cx.fillStyle=wg; cx.fillRect(0,0,W,H); cx.globalAlpha=1;

        SPRITES.furnace = c;
    }
    // 烧烤架 - 渐变立体
    {
        const s=2, W=30*s, H=26*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 烟雾（底层）
        cx.globalAlpha=0.06;
        cx.fillStyle='#AAA';
        cx.beginPath(); cx.ellipse(15*s,4*s,6*s,3*s,0,0,Math.PI*2); cx.fill();
        cx.globalAlpha=0.04;
        cx.beginPath(); cx.ellipse(13*s,2*s,4*s,2*s,0,0,Math.PI*2); cx.fill();
        cx.globalAlpha=1;

        // 架子腿 - 渐变木质
        const legG = cx.createLinearGradient(4*s,8*s,7*s,8*s);
        legG.addColorStop(0,'#4A3020'); legG.addColorStop(0.5,'#6A5040'); legG.addColorStop(1,'#4A3020');
        cx.fillStyle=legG; cx.fillRect(4*s,8*s,3*s,16*s); cx.fillRect(23*s,8*s,3*s,16*s);
        // 横杆 - 渐变金属
        const barG = cx.createLinearGradient(4*s,7*s,4*s,10*s);
        barG.addColorStop(0,'#8A7A6A'); barG.addColorStop(0.3,'#7A6A5A'); barG.addColorStop(1,'#5A4A3A');
        cx.fillStyle=barG; cx.fillRect(4*s,7*s,22*s,3*s);
        // 烤网格 - 金属光泽
        cx.strokeStyle='#909090'; cx.lineWidth=s*0.6;
        for(let i=0;i<9;i++){cx.beginPath();cx.moveTo((7+i*2)*s,10*s);cx.lineTo((7+i*2)*s,17*s);cx.stroke();}
        cx.strokeStyle='#888'; cx.beginPath();cx.moveTo(7*s,12*s);cx.lineTo(24*s,12*s);cx.stroke();
        cx.beginPath();cx.moveTo(7*s,15*s);cx.lineTo(24*s,15*s);cx.stroke();
        // 食物 - 渐变烤肉
        const meatG = cx.createRadialGradient(11*s,12*s,0,11*s,12*s,2*s);
        meatG.addColorStop(0,'#E89060'); meatG.addColorStop(1,'#B06030');
        cx.fillStyle=meatG; cx.beginPath(); cx.ellipse(11*s,12*s,2*s,1.2*s,0.2,0,Math.PI*2); cx.fill();
        const meatG2 = cx.createRadialGradient(17*s,12*s,0,17*s,12*s,2*s);
        meatG2.addColorStop(0,'#F0A070'); meatG2.addColorStop(1,'#C07040');
        cx.fillStyle=meatG2; cx.beginPath(); cx.ellipse(17*s,12*s,2*s,1.2*s,-0.2,0,Math.PI*2); cx.fill();
        // 烤痕
        cx.strokeStyle='rgba(80,30,0,0.3)'; cx.lineWidth=s*0.4;
        cx.beginPath();cx.moveTo(10*s,12*s);cx.lineTo(12*s,12*s);cx.stroke();
        cx.beginPath();cx.moveTo(16*s,12*s);cx.lineTo(18*s,12*s);cx.stroke();
        // 火焰 - 渐变
        const fireG = cx.createRadialGradient(15*s,19*s,0,15*s,20*s,5*s);
        fireG.addColorStop(0,'#FFEE44'); fireG.addColorStop(0.3,'#FFAA00'); fireG.addColorStop(0.6,'#FF6600'); fireG.addColorStop(1,'rgba(255,0,0,0)');
        cx.fillStyle=fireG;
        cx.beginPath(); cx.moveTo(10*s,22*s); cx.quadraticCurveTo(11*s,17*s,13*s,16*s);
        cx.quadraticCurveTo(15*s,15*s,17*s,16*s); cx.quadraticCurveTo(19*s,17*s,20*s,22*s); cx.closePath(); cx.fill();
        // 余烬光晕
        [[10,22],[13,21],[17,21],[15,22]].forEach(([ex,ey])=>{
            cx.fillStyle='#FF6600'; cx.beginPath(); cx.arc(ex*s,ey*s,s*0.5,0,Math.PI*2); cx.fill();
            cx.globalAlpha=0.12; cx.fillStyle='#FF8800'; cx.beginPath(); cx.arc(ex*s,ey*s,s*1.5,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
        });
        // 底座 - 渐变石板
        const baseG = cx.createLinearGradient(3*s,24*s,3*s,26*s);
        baseG.addColorStop(0,'#605040'); baseG.addColorStop(1,'#403020');
        cx.fillStyle=baseG; cx.fillRect(3*s,24*s,24*s,2*s);
        // 温暖光晕
        cx.globalAlpha=0.08;
        const wg = cx.createRadialGradient(15*s,18*s,2*s,15*s,18*s,10*s);
        wg.addColorStop(0,'#FF8800'); wg.addColorStop(1,'rgba(255,80,0,0)');
        cx.fillStyle=wg; cx.fillRect(0,0,W,H); cx.globalAlpha=1;

        SPRITES.barbecue = c;
    }
    // 箭塔 - 渐变立体
    {
        const s=2, W=26*s, H=40*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 塔基 - 渐变石砖
        const baseG = cx.createLinearGradient(3*s,30*s,3*s,40*s);
        baseG.addColorStop(0,'#7A7A88'); baseG.addColorStop(0.5,'#6A6A78'); baseG.addColorStop(1,'#505060');
        cx.fillStyle=baseG;
        cx.beginPath(); cx.moveTo(3*s,32*s); cx.lineTo(23*s,32*s);
        cx.arcTo(24*s,32*s,24*s,33*s,s); cx.lineTo(24*s,39*s);
        cx.arcTo(24*s,40*s,22*s,40*s,s); cx.lineTo(4*s,40*s);
        cx.arcTo(3*s,40*s,3*s,38*s,s); cx.lineTo(3*s,33*s);
        cx.arcTo(3*s,32*s,5*s,32*s,s); cx.closePath(); cx.fill();
        // 塔基石块纹理
        cx.strokeStyle='rgba(0,0,0,0.08)'; cx.lineWidth=s*0.4;
        cx.beginPath();cx.moveTo(10*s,32*s);cx.lineTo(10*s,40*s);cx.stroke();
        cx.beginPath();cx.moveTo(17*s,32*s);cx.lineTo(17*s,40*s);cx.stroke();
        cx.beginPath();cx.moveTo(3*s,36*s);cx.lineTo(24*s,36*s);cx.stroke();

        // 塔身 - 渐变
        const bodyG = cx.createLinearGradient(5*s,12*s,20*s,12*s);
        bodyG.addColorStop(0,'#6A6A78'); bodyG.addColorStop(0.3,'#8A8A98'); bodyG.addColorStop(0.7,'#7A7A88'); bodyG.addColorStop(1,'#5A5A68');
        cx.fillStyle=bodyG; cx.fillRect(6*s,12*s,14*s,18*s);
        // 塔身石纹
        cx.strokeStyle='rgba(0,0,0,0.06)'; cx.lineWidth=s*0.3;
        for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(6*s,(14+i*3)*s);cx.lineTo(20*s,(14+i*3)*s);cx.stroke();}
        // 塔身高光
        cx.fillStyle='rgba(255,255,255,0.06)';
        cx.fillRect(7*s,13*s,4*s,16*s);

        // 城垛 - 渐变
        const battG = cx.createLinearGradient(3*s,7*s,3*s,13*s);
        battG.addColorStop(0,'#9A9AA8'); battG.addColorStop(1,'#7A7A88');
        cx.fillStyle=battG; cx.fillRect(3*s,10*s,20*s,3*s);
        [3,7,11,15,19].forEach(x => {
            cx.fillStyle=battG; cx.fillRect(x*s,7*s,3*s,5*s);
            // 垛口高光
            cx.fillStyle='rgba(255,255,255,0.1)'; cx.fillRect(x*s,7*s,1*s,s);
        });

        // 箭窗 - 深色凹陷
        cx.fillStyle='#1A1A2A';
        cx.fillRect(11*s,17*s,4*s,6*s);
        cx.fillRect(12*s,16*s,2*s,s);
        // 窗口内光
        cx.fillStyle='rgba(255,100,50,0.15)';
        cx.fillRect(11*s,17*s,4*s,6*s);

        // 旗杆和旗帜
        cx.fillStyle='#5A4030'; cx.fillRect(12*s,s,s,8*s);
        const flagG = cx.createLinearGradient(13*s,s,18*s,s);
        flagG.addColorStop(0,'#DD2222'); flagG.addColorStop(1,'#AA1818');
        cx.fillStyle=flagG; cx.fillRect(13*s,s,5*s,3*s);
        // 旗帜高光
        cx.fillStyle='#FF4444'; cx.fillRect(13*s,2*s,3*s,s);

        // 积雪
        cx.fillStyle='#EEF4FA';
        [3,7,11,15,19].forEach(x => {
            cx.beginPath(); cx.ellipse((x+1.5)*s,7*s,2*s,0.8*s,0,Math.PI,Math.PI*2); cx.fill();
        });
        cx.fillStyle='#E0E8F0';
        cx.beginPath(); cx.ellipse(13*s,10*s,8*s,s,0,Math.PI,Math.PI*2); cx.fill();

        SPRITES.tower = c;
    }
    // 仓库 - 渐变小木屋
    {
        const s=2, W=34*s, H=30*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 墙壁 - 木质渐变
        const wallG = cx.createLinearGradient(2*s,17*s,2*s,28*s);
        wallG.addColorStop(0,'#8A6A50'); wallG.addColorStop(0.5,'#7A5A40'); wallG.addColorStop(1,'#6A4A30');
        cx.fillStyle=wallG; cx.fillRect(2*s,18*s,30*s,10*s);
        // 墙壁顶线
        cx.fillStyle='#9A7A60'; cx.fillRect(2*s,17*s,30*s,s);
        // 木纹 - 柔和
        cx.strokeStyle='rgba(0,0,0,0.06)'; cx.lineWidth=s*0.3;
        for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(2*s,(19+i*2)*s);cx.lineTo(32*s,(19+i*2)*s);cx.stroke();}
        // 墙壁高光
        cx.fillStyle='rgba(255,255,255,0.04)'; cx.fillRect(3*s,18*s,10*s,8*s);
        // 基石
        const fndG = cx.createLinearGradient(1*s,28*s,1*s,30*s);
        fndG.addColorStop(0,'#6A4A30'); fndG.addColorStop(1,'#5A3A20');
        cx.fillStyle=fndG; cx.fillRect(1*s,28*s,32*s,2*s);

        // 屋顶 - 渐变瓦片
        const roofG = cx.createLinearGradient(17*s,9*s,17*s,18*s);
        roofG.addColorStop(0,'#9A5523'); roofG.addColorStop(0.5,'#8B4513'); roofG.addColorStop(1,'#7A3A10');
        cx.fillStyle=roofG;
        cx.beginPath(); cx.moveTo(17*s,7*s); cx.lineTo(33*s,18*s); cx.lineTo(1*s,18*s); cx.closePath(); cx.fill();
        // 屋顶边缘
        cx.fillStyle='#6A2A08'; cx.fillRect(1*s,18*s,32*s,s);
        // 屋脊线
        cx.strokeStyle='#AA6633'; cx.lineWidth=s*0.6;
        cx.beginPath(); cx.moveTo(17*s,7*s); cx.lineTo(17*s,8*s); cx.stroke();
        // 屋顶纹理
        cx.strokeStyle='rgba(0,0,0,0.06)'; cx.lineWidth=s*0.3;
        for(let i=0;i<4;i++){
            const y=(10+i*2)*s;
            cx.beginPath();cx.moveTo((17-i*4)*s,y);cx.lineTo((17+i*4)*s,y);cx.stroke();
        }

        // 门 - 渐变木门
        const doorG = cx.createLinearGradient(14*s,20*s,20*s,20*s);
        doorG.addColorStop(0,'#4A3020'); doorG.addColorStop(0.5,'#3A2010'); doorG.addColorStop(1,'#4A3020');
        cx.fillStyle=doorG; cx.fillRect(14*s,20*s,6*s,8*s);
        cx.fillStyle='#5A4030'; cx.fillRect(15*s,19*s,4*s,s);
        // 门把 - 金属光泽
        cx.fillStyle='#D8C060'; cx.beginPath(); cx.arc(18.5*s,24*s,0.7*s,0,Math.PI*2); cx.fill();
        cx.fillStyle='#E8D080'; cx.beginPath(); cx.arc(18.3*s,23.8*s,0.3*s,0,Math.PI*2); cx.fill();
        // 门框
        cx.strokeStyle='#5A3A1A'; cx.lineWidth=s*0.8;
        cx.strokeRect(13.5*s,19*s,7*s,9*s);

        // 窗户 - 渐变玻璃
        [[5,20],[24,20]].forEach(([wx,wy])=>{
            const winG = cx.createLinearGradient(wx*s,wy*s,wx*s,(wy+4)*s);
            winG.addColorStop(0,'#80B0E0'); winG.addColorStop(1,'#5080B0');
            cx.fillStyle=winG; cx.fillRect(wx*s,wy*s,5*s,4*s);
            // 窗框
            cx.strokeStyle='#8A6A50'; cx.lineWidth=s*0.6;
            cx.strokeRect(wx*s,wy*s,5*s,4*s);
            // 十字窗格
            cx.strokeStyle='#9A7A60'; cx.lineWidth=s*0.3;
            cx.beginPath();cx.moveTo((wx+2.5)*s,wy*s);cx.lineTo((wx+2.5)*s,(wy+4)*s);cx.stroke();
            cx.beginPath();cx.moveTo(wx*s,(wy+2)*s);cx.lineTo((wx+5)*s,(wy+2)*s);cx.stroke();
            // 窗户反光
            cx.fillStyle='rgba(255,255,255,0.12)';
            cx.fillRect((wx+0.5)*s,(wy+0.5)*s,2*s,1.5*s);
        });

        // 积雪
        cx.fillStyle='#EEF4FA';
        cx.beginPath(); cx.ellipse(17*s,8*s,5*s,1.2*s,0,Math.PI,Math.PI*2); cx.fill();
        cx.fillStyle='#E0E8F0';
        cx.beginPath(); cx.ellipse(10*s,12*s,3*s,s,-0.3,Math.PI,Math.PI*2); cx.fill();

        SPRITES.storage = c;
    }
    // 工作台 - 渐变精致
    {
        const s=2, W=30*s, H=22*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 桌面 - 渐变木质
        const topG = cx.createLinearGradient(2*s,6*s,2*s,11*s);
        topG.addColorStop(0,'#B08A30'); topG.addColorStop(0.3,'#9A7820'); topG.addColorStop(0.7,'#8B6914'); topG.addColorStop(1,'#6B4F10');
        cx.fillStyle=topG;
        cx.beginPath(); cx.moveTo(2*s,7*s); cx.lineTo(28*s,7*s);
        cx.arcTo(29*s,7*s,29*s,8*s,s); cx.lineTo(29*s,10*s);
        cx.arcTo(29*s,11*s,27*s,11*s,s); cx.lineTo(2*s,11*s);
        cx.arcTo(s,11*s,s,9*s,s); cx.lineTo(s,8*s);
        cx.arcTo(s,7*s,3*s,7*s,s); cx.closePath(); cx.fill();
        // 桌面纹理
        cx.strokeStyle='rgba(0,0,0,0.06)'; cx.lineWidth=s*0.3;
        cx.beginPath();cx.moveTo(5*s,8*s);cx.lineTo(25*s,8*s);cx.stroke();
        cx.beginPath();cx.moveTo(8*s,9*s);cx.lineTo(22*s,9*s);cx.stroke();
        // 桌面高光
        cx.fillStyle='rgba(255,255,255,0.06)'; cx.fillRect(4*s,7*s,8*s,s);

        // 桌腿 - 渐变
        const legG = cx.createLinearGradient(4*s,11*s,7*s,11*s);
        legG.addColorStop(0,'#5A4008'); legG.addColorStop(0.5,'#7A5E1A'); legG.addColorStop(1,'#5A4008');
        cx.fillStyle=legG; cx.fillRect(4*s,11*s,3*s,8*s); cx.fillRect(23*s,11*s,3*s,8*s);
        // 桌脚底
        cx.fillStyle='#4A3008'; cx.fillRect(3*s,19*s,5*s,s); cx.fillRect(22*s,19*s,5*s,s);
        // 横撑
        cx.fillStyle='#6A4F10'; cx.fillRect(7*s,15*s,16*s,s);

        // 锤子 - 更精致
        cx.fillStyle='#A0A0A0';
        cx.beginPath(); cx.moveTo(8*s,2*s); cx.lineTo(12*s,2*s);
        cx.lineTo(12*s,3.5*s); cx.lineTo(8*s,3.5*s); cx.closePath(); cx.fill();
        cx.fillStyle='#BABABA'; cx.fillRect(8.5*s,2*s,3*s,0.5*s); // 锤头高光
        cx.fillStyle='#654321'; cx.fillRect(10*s,3.5*s,s,4*s); // 锤柄

        // 锯子 - 更真实
        cx.fillStyle='#808080';
        cx.beginPath(); cx.moveTo(17*s,s); cx.lineTo(20*s,s); cx.lineTo(20*s,5*s); cx.lineTo(17*s,5*s); cx.closePath(); cx.fill();
        // 锯齿
        cx.fillStyle='#909090';
        for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(17*s,(1.5+i)*s);cx.lineTo(16.5*s,(1.8+i)*s);cx.lineTo(17*s,(2+i)*s);cx.closePath();cx.fill();}
        cx.fillStyle='#5A7A40'; cx.fillRect(17.5*s,5*s,2*s,2*s); // 锯柄

        // 钉子散落
        cx.fillStyle='#BBB';
        [[21,4],[22,5],[24,5]].forEach(([nx,ny])=>{
            cx.beginPath(); cx.ellipse(nx*s,ny*s,0.8*s,0.3*s,0.3,0,Math.PI*2); cx.fill();
        });
        // 木屑
        cx.fillStyle='#C8A060'; cx.globalAlpha=0.4;
        [[7,9],[12,10],[20,10]].forEach(([sx,sy])=>{
            cx.beginPath(); cx.arc(sx*s,sy*s,s*0.5,0,Math.PI*2); cx.fill();
        });
        cx.globalAlpha=1;

        // buff光晕
        cx.globalAlpha=0.06;
        const buffG = cx.createRadialGradient(15*s,10*s,s,15*s,10*s,12*s);
        buffG.addColorStop(0,'#FF5722'); buffG.addColorStop(1,'rgba(255,87,34,0)');
        cx.fillStyle=buffG; cx.fillRect(0,0,W,H); cx.globalAlpha=1;

        SPRITES.workbench = c;
    }
    // 家园小屋（主屋） - 渐变豪华
    {
        const s=2, W=44*s, H=40*s;
        const c = createCanvas(W,H), cx = c.getContext('2d');

        // 墙壁 - 砖石渐变
        const wallG = cx.createLinearGradient(4*s,17*s,4*s,36*s);
        wallG.addColorStop(0,'#D8B888'); wallG.addColorStop(0.5,'#C8A878'); wallG.addColorStop(1,'#A88858');
        cx.fillStyle=wallG; cx.fillRect(4*s,18*s,36*s,18*s);
        // 墙壁顶装饰线
        cx.fillStyle='#DCC098'; cx.fillRect(4*s,17*s,36*s,s);
        // 砖纹
        cx.strokeStyle='rgba(0,0,0,0.05)'; cx.lineWidth=s*0.3;
        for(let i=0;i<8;i++){cx.beginPath();cx.moveTo(4*s,(19+i*2)*s);cx.lineTo(40*s,(19+i*2)*s);cx.stroke();}
        for(let i=0;i<4;i++){cx.beginPath();cx.moveTo((10+i*8)*s,18*s);cx.lineTo((10+i*8)*s,36*s);cx.stroke();}
        // 墙壁高光
        cx.fillStyle='rgba(255,255,255,0.04)'; cx.fillRect(5*s,18*s,14*s,16*s);
        // 基石
        cx.fillStyle='#A08050'; cx.fillRect(3*s,36*s,38*s,2*s);

        // 屋顶 - 渐变瓦片三角
        const roofG = cx.createLinearGradient(22*s,5*s,22*s,20*s);
        roofG.addColorStop(0,'#AA6633'); roofG.addColorStop(0.4,'#8B4513'); roofG.addColorStop(1,'#7A3A10');
        cx.fillStyle=roofG;
        cx.beginPath(); cx.moveTo(22*s,4*s); cx.lineTo(44*s,18*s); cx.lineTo(0,18*s); cx.closePath(); cx.fill();
        // 屋顶边缘阴影
        cx.fillStyle='#6A2A08'; cx.fillRect(0,18*s,44*s,s);
        // 屋脊
        cx.strokeStyle='#BB7733'; cx.lineWidth=s; cx.beginPath();cx.moveTo(22*s,4*s);cx.lineTo(22*s,5*s);cx.stroke();
        // 瓦片纹理
        cx.strokeStyle='rgba(0,0,0,0.05)'; cx.lineWidth=s*0.3;
        for(let i=1;i<7;i++){
            const y=(6+i*2)*s;
            cx.beginPath();cx.moveTo((22-i*3.5)*s,y);cx.lineTo((22+i*3.5)*s,y);cx.stroke();
        }

        // 烟囱 - 渐变砖
        const chimG = cx.createLinearGradient(30*s,4*s,35*s,4*s);
        chimG.addColorStop(0,'#606060'); chimG.addColorStop(0.5,'#808080'); chimG.addColorStop(1,'#606060');
        cx.fillStyle=chimG; cx.fillRect(30*s,4*s,5*s,14*s);
        cx.fillStyle='#909090'; cx.fillRect(29*s,3*s,7*s,s);
        // 烟雾
        cx.globalAlpha=0.05;
        cx.fillStyle='#AAA';
        cx.beginPath(); cx.ellipse(32*s,s,3.5*s,2*s,0,0,Math.PI*2); cx.fill();
        cx.globalAlpha=1;

        // 门 - 渐变木门
        const doorG = cx.createLinearGradient(18*s,24*s,26*s,24*s);
        doorG.addColorStop(0,'#6A4A2A'); doorG.addColorStop(0.5,'#5A3A1A'); doorG.addColorStop(1,'#6A4A2A');
        cx.fillStyle=doorG; cx.fillRect(18*s,24*s,8*s,12*s);
        cx.fillStyle='#7A5A3A'; cx.fillRect(19*s,23*s,6*s,s);
        // 门把
        cx.fillStyle='#D8C060'; cx.beginPath(); cx.arc(24*s,29*s,0.8*s,0,Math.PI*2); cx.fill();
        cx.fillStyle='#E8D080'; cx.beginPath(); cx.arc(23.7*s,28.7*s,0.3*s,0,Math.PI*2); cx.fill();
        // 门框装饰
        cx.strokeStyle='#8A6A4A'; cx.lineWidth=s*0.8;
        cx.strokeRect(17.5*s,23*s,9*s,13*s);
        // 拱形门顶
        cx.strokeStyle='#8A6A4A'; cx.lineWidth=s*0.6;
        cx.beginPath(); cx.arc(22*s,23*s,4*s,Math.PI,Math.PI*2); cx.stroke();

        // 窗户
        [[7,24],[31,24]].forEach(([wx,wy])=>{
            const winG = cx.createLinearGradient(wx*s,wy*s,wx*s,(wy+5)*s);
            winG.addColorStop(0,'#80B0E0'); winG.addColorStop(1,'#5080B0');
            cx.fillStyle=winG; cx.fillRect(wx*s,wy*s,6*s,5*s);
            // 窗框
            cx.strokeStyle='#A88858'; cx.lineWidth=s*0.6;
            cx.strokeRect(wx*s,wy*s,6*s,5*s);
            // 十字窗格
            cx.strokeStyle='#B89868'; cx.lineWidth=s*0.3;
            cx.beginPath();cx.moveTo((wx+3)*s,wy*s);cx.lineTo((wx+3)*s,(wy+5)*s);cx.stroke();
            cx.beginPath();cx.moveTo(wx*s,(wy+2.5)*s);cx.lineTo((wx+6)*s,(wy+2.5)*s);cx.stroke();
            // 反光
            cx.fillStyle='rgba(255,255,255,0.15)';
            cx.fillRect((wx+0.5)*s,(wy+0.5)*s,2.5*s,2*s);
        });

        // 花盆
        [[8,29],[32,29]].forEach(([px,py])=>{
            cx.fillStyle='#B06030';
            cx.beginPath(); cx.moveTo(px*s,(py+2)*s); cx.lineTo((px+4)*s,(py+2)*s);
            cx.lineTo((px+3.5)*s,py*s); cx.lineTo((px+0.5)*s,py*s); cx.closePath(); cx.fill();
            cx.fillStyle='#4CAF50'; cx.beginPath(); cx.arc((px+1.5)*s,(py-0.5)*s,s*0.8,0,Math.PI*2); cx.fill();
            cx.fillStyle='#66BB6A'; cx.beginPath(); cx.arc((px+2.5)*s,(py-1)*s,s*0.6,0,Math.PI*2); cx.fill();
        });

        // 积雪
        cx.fillStyle='#EEF4FA';
        cx.beginPath(); cx.ellipse(15*s,8*s,5*s,1.2*s,0.1,Math.PI,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(28*s,11*s,4*s,s,-0.1,Math.PI,Math.PI*2); cx.fill();
        cx.fillStyle='#F0F4FA';
        cx.beginPath(); cx.ellipse(32*s,3.5*s,3*s,0.8*s,0,Math.PI,Math.PI*2); cx.fill();

        // 挂灯 - 温暖光晕
        [[5,21],[38,21]].forEach(([lx,ly])=>{
            cx.fillStyle='#FFE066'; cx.beginPath(); cx.arc(lx*s,ly*s,s*0.7,0,Math.PI*2); cx.fill();
            cx.globalAlpha=0.1;
            const lg = cx.createRadialGradient(lx*s,ly*s,0,lx*s,ly*s,3*s);
            lg.addColorStop(0,'#FFCC00'); lg.addColorStop(1,'rgba(255,200,0,0)');
            cx.fillStyle=lg; cx.beginPath(); cx.arc(lx*s,ly*s,3*s,0,Math.PI*2); cx.fill();
            cx.globalAlpha=1;
        });

        SPRITES.homeHouse = c;
    }
}

// ---- 地面纹理 - 柔和渐变 ----
function generateGroundTiles() {
    SPRITES.ground = [];
    const T = typeof CONFIG !== 'undefined' ? CONFIG.TILE_SIZE : 60;

    // 三种雪地变体 - 渐变更柔和
    const snowPalettes = [
        {base:'#E4ECF4',v1:'#DAE4EE',v2:'#EEF2F8',ac:'#CCD8E4',dot:'#B8C8D8'},
        {base:'#DAE2EC',v1:'#D0DAE4',v2:'#E6EEF6',ac:'#C2CED8',dot:'#B2BEC8'},
        {base:'#EAF0F8',v1:'#E0E8F2',v2:'#F2F6FC',ac:'#D6E0EA',dot:'#C6D2DC'},
    ];
    snowPalettes.forEach(p => {
        const c = createCanvas(T,T), cx = c.getContext('2d');
        // 基色渐变（径向，更自然）
        const bg = cx.createRadialGradient(T*0.3,T*0.3,0,T*0.5,T*0.5,T*0.8);
        bg.addColorStop(0,p.v2); bg.addColorStop(1,p.base);
        cx.fillStyle=bg; cx.fillRect(0,0,T,T);
        // 柔和雪纹
        for(let i=0;i<30;i++){
            cx.fillStyle=Math.random()>0.5?p.v1:p.v2;
            cx.globalAlpha=0.3+Math.random()*0.3;
            const size=2+Math.random()*4;
            cx.beginPath(); cx.ellipse(Math.random()*T,Math.random()*T,size,size*0.5,Math.random()*Math.PI,0,Math.PI*2); cx.fill();
        }
        cx.globalAlpha=1;
        // 脚印痕迹感
        for(let i=0;i<2;i++){
            cx.fillStyle=p.ac; cx.globalAlpha=0.12;
            cx.beginPath(); cx.ellipse(Math.random()*T,Math.random()*T,2+Math.random()*2,1+Math.random(),Math.random()*Math.PI,0,Math.PI*2); cx.fill();
        }
        // 冰晶闪光
        cx.globalAlpha=0.2;
        for(let i=0;i<3;i++){
            cx.fillStyle='#FFF'; cx.beginPath(); cx.arc(Math.random()*T,Math.random()*T,0.5+Math.random()*0.7,0,Math.PI*2); cx.fill();
        }
        cx.globalAlpha=1;
        SPRITES.ground.push(c);
    });

    // 冰面 - 更逼真
    {
        const c = createCanvas(T,T), cx = c.getContext('2d');
        // 渐变冰色
        const ig = cx.createLinearGradient(0,0,T,T);
        ig.addColorStop(0,'#A0C4D8'); ig.addColorStop(0.3,'#B0D4E8'); ig.addColorStop(0.6,'#BCD8EC'); ig.addColorStop(1,'#C4E0F0');
        cx.fillStyle=ig; cx.fillRect(0,0,T,T);
        // 冰面反光
        cx.globalAlpha=0.2; cx.fillStyle='#E0F0FF';
        cx.beginPath(); cx.ellipse(18,12,14,5,0.3,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(40,35,10,4,-0.2,0,Math.PI*2); cx.fill();
        // 冰裂纹
        cx.globalAlpha=0.15; cx.strokeStyle='#80A8C8'; cx.lineWidth=0.8;
        cx.beginPath(); cx.moveTo(10,8); cx.quadraticCurveTo(25,15,35,22); cx.quadraticCurveTo(45,25,50,18); cx.stroke();
        cx.beginPath(); cx.moveTo(5,35); cx.quadraticCurveTo(20,42,25,45); cx.quadraticCurveTo(35,48,45,40); cx.stroke();
        // 气泡
        cx.globalAlpha=0.1; cx.fillStyle='#D8F0FF';
        cx.beginPath(); cx.arc(20,30,3,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(40,15,2,0,Math.PI*2); cx.fill();
        cx.globalAlpha=1;
        SPRITES.ground.push(c);
    }

    // 家园地面（温暖的木板/石板地） - 更精致
    {
        const c = createCanvas(T,T), cx = c.getContext('2d');
        // 基色渐变
        const hg = cx.createLinearGradient(0,0,T,T);
        hg.addColorStop(0,'#C8B090');
        hg.addColorStop(1,'#D0B898');
        cx.fillStyle=hg; cx.fillRect(0,0,T,T);
        // 木板纹
        for(let i=0;i<6;i++){
            cx.fillStyle=i%2===0?'#BCA880':'#D0BC98';
            cx.fillRect(0,i*10,T,10);
            cx.fillStyle='#A89868'; cx.fillRect(0,i*10+9,T,1);
            // 木纹细节
            cx.fillStyle='#B09870';
            cx.globalAlpha=0.3;
            cx.fillRect(Math.random()*20,i*10+2,15+Math.random()*15,1);
            cx.globalAlpha=1;
        }
        // 砖缝
        for(let i=0;i<4;i++){
            cx.fillStyle='#B8A478';
            cx.fillRect(15+i*15,0,1,T);
        }
        SPRITES.ground.push(c); // index 4
    }

    // 深雪地（边缘区域）
    {
        const c = createCanvas(T,T), cx = c.getContext('2d');
        cx.fillStyle='#C8D4E0'; cx.fillRect(0,0,T,T);
        for(let i=0;i<30;i++){
            cx.fillStyle=Math.random()>0.5?'#BCC8D8':'#D0DCE8';
            cx.fillRect(Math.random()*T,Math.random()*T,3+Math.random()*6,3+Math.random()*4);
        }
        // 雪堆凸起
        cx.fillStyle='#D8E4F0';
        cx.globalAlpha=0.4;
        cx.beginPath(); cx.ellipse(20,30,15,8,0,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(45,15,10,6,0.5,0,Math.PI*2); cx.fill();
        cx.globalAlpha=1;
        SPRITES.ground.push(c); // index 5
    }
}

// ---- 装饰精灵 - 渐变立体 ----
function generateDecorationSprites() {
    // 雪堆 - 渐变多层
    {
        const c = createCanvas(30,20), cx = c.getContext('2d');
        // 底层阴影
        cx.fillStyle='rgba(0,0,40,0.06)';
        cx.beginPath(); cx.ellipse(16,17,12,3,0.1,0,Math.PI*2); cx.fill();
        // 底层雪
        const sg1 = cx.createRadialGradient(13,13,1,15,14,13);
        sg1.addColorStop(0,'#F0F4FA'); sg1.addColorStop(0.5,'#E0E8F0'); sg1.addColorStop(1,'#C8D0DC');
        cx.fillStyle=sg1; cx.beginPath(); cx.ellipse(15,14,13,7,0,0,Math.PI*2); cx.fill();
        // 中层雪
        const sg2 = cx.createRadialGradient(11,10,1,13,12,8);
        sg2.addColorStop(0,'#F8FCFF'); sg2.addColorStop(1,'#E4ECF4');
        cx.fillStyle=sg2; cx.beginPath(); cx.ellipse(13,12,8,5,0,0,Math.PI*2); cx.fill();
        // 顶层高光
        const sg3 = cx.createRadialGradient(10,9,0,11,10,4);
        sg3.addColorStop(0,'#FFFFFF'); sg3.addColorStop(1,'#F0F4FA');
        cx.fillStyle=sg3; cx.beginPath(); cx.ellipse(11,10,4,3,-0.2,0,Math.PI*2); cx.fill();
        // 闪光点
        cx.fillStyle='rgba(255,255,255,0.6)';
        cx.beginPath(); cx.arc(9,9,0.8,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(14,11,0.6,0,Math.PI*2); cx.fill();
        SPRITES.snowPile = c;
    }
    // 枯草 - 渐变曲线
    {
        const c = createCanvas(24,28), cx = c.getContext('2d');
        // 根部土色
        cx.fillStyle='#6A5A30'; cx.beginPath(); cx.ellipse(12,27,5,2,0,0,Math.PI*2); cx.fill();
        // 草茎 - 渐变
        const grassColors = [
            {b:'#6A5A30',t:'#9A8A60'},{b:'#5A4A20',t:'#8A7A50'},{b:'#7A6A40',t:'#AA9A70'},
            {b:'#6A5A30',t:'#9A8A60'},{b:'#5A4A20',t:'#8A7A50'},{b:'#4A3A10',t:'#7A6A40'},{b:'#7A6A40',t:'#AA9A70'}
        ];
        grassColors.forEach((gc,i) => {
            const grad = cx.createLinearGradient(12,27,12+(i-3)*3.5,1+Math.random()*3);
            grad.addColorStop(0,gc.b); grad.addColorStop(1,gc.t);
            cx.strokeStyle=grad; cx.lineWidth=1.2+Math.random()*0.5;
            cx.beginPath();
            cx.moveTo(12+(i-3)*2.5,27);
            cx.quadraticCurveTo(12+(i-3)*4,8+Math.random()*4,12+(i-3)*3.5,1+Math.random()*3);
            cx.stroke();
        });
        // 种子穗 - 渐变
        const seedG = cx.createRadialGradient(12,3,0,12,3,2);
        seedG.addColorStop(0,'#C0A070'); seedG.addColorStop(1,'#907040');
        cx.fillStyle=seedG; cx.beginPath(); cx.ellipse(12,3,1.8,1.2,0.3,0,Math.PI*2); cx.fill();
        SPRITES.deadGrass = c;
    }
    // 蘑菇 - 渐变可爱
    {
        const s=2, c = createCanvas(10*s,10*s), cx = c.getContext('2d');
        // 茎 - 渐变
        const stemG = cx.createLinearGradient(4*s,6*s,6*s,6*s);
        stemG.addColorStop(0,'#D8C8B0'); stemG.addColorStop(0.5,'#F0E8D8'); stemG.addColorStop(1,'#D8C8B0');
        cx.fillStyle=stemG; cx.fillRect(4*s,6*s,2*s,4*s);
        cx.fillStyle='#D0C0A0'; cx.fillRect(3*s,9*s,4*s,s);
        // 蘑菇帽 - 径向渐变
        const capG = cx.createRadialGradient(5*s,2.5*s,0.5*s,5*s,3*s,4*s);
        capG.addColorStop(0,'#E04040'); capG.addColorStop(0.5,'#C03030'); capG.addColorStop(1,'#901818');
        cx.fillStyle=capG;
        cx.beginPath(); cx.ellipse(5*s,3.5*s,4*s,2.5*s,0,Math.PI,Math.PI*2); cx.fill();
        cx.beginPath(); cx.ellipse(5*s,3.5*s,4*s,2.5*s,0,0,Math.PI); cx.fill();
        // 白点
        cx.fillStyle='#FFF';
        cx.beginPath(); cx.arc(3.5*s,2.5*s,s*0.5,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(6.5*s,2*s,s*0.4,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(5*s,3.5*s,s*0.35,0,Math.PI*2); cx.fill();
        // 帽底阴影
        cx.fillStyle='rgba(0,0,0,0.08)';
        cx.beginPath(); cx.ellipse(5*s,4*s,3.5*s,0.8*s,0,0,Math.PI*2); cx.fill();
        // 高光
        cx.fillStyle='rgba(255,255,255,0.15)';
        cx.beginPath(); cx.ellipse(4*s,2*s,1.5*s,s,-0.3,0,Math.PI*2); cx.fill();
        SPRITES.mushroom = c;
    }
    // 围栏 - 渐变木质
    {
        const c = createCanvas(64,34), cx = c.getContext('2d');
        // 竖桩 - 渐变木柱
        [2,28,55].forEach(x => {
            const pG = cx.createLinearGradient(x,4,x+5,4);
            pG.addColorStop(0,'#6A4A20'); pG.addColorStop(0.4,'#8A6A40'); pG.addColorStop(1,'#6A4A20');
            cx.fillStyle=pG; cx.fillRect(x,4,5,26);
            // 桩头尖顶
            const tG = cx.createLinearGradient(x,0,x+5,0);
            tG.addColorStop(0,'#7A5A30'); tG.addColorStop(0.5,'#9A7A50'); tG.addColorStop(1,'#7A5A30');
            cx.fillStyle=tG;
            cx.beginPath(); cx.moveTo(x,4); cx.lineTo(x+2.5,0); cx.lineTo(x+5,4); cx.closePath(); cx.fill();
        });
        // 横栏 - 渐变
        const barG = cx.createLinearGradient(0,9,0,12);
        barG.addColorStop(0,'#B08A40'); barG.addColorStop(0.5,'#A0782A'); barG.addColorStop(1,'#8A6820');
        cx.fillStyle=barG; cx.fillRect(0,9,62,3); cx.fillRect(0,20,62,3);
        // 横栏纹理
        cx.strokeStyle='rgba(0,0,0,0.06)'; cx.lineWidth=0.5;
        cx.beginPath();cx.moveTo(0,10.5);cx.lineTo(62,10.5);cx.stroke();
        cx.beginPath();cx.moveTo(0,21.5);cx.lineTo(62,21.5);cx.stroke();
        // 积雪 - 柔和椭圆
        cx.fillStyle='#EEF4FA';
        cx.beginPath(); cx.ellipse(31,8,30,2,0,Math.PI,Math.PI*2); cx.fill();
        [2,28,55].forEach(x => {
            cx.beginPath(); cx.ellipse(x+2.5,1,3,1.5,0,Math.PI,Math.PI*2); cx.fill();
        });
        // 冰棱
        cx.fillStyle='#D0E4F4';
        [10,35,50].forEach(x=>{
            cx.beginPath(); cx.moveTo(x,11); cx.lineTo(x+0.5,15); cx.lineTo(x-0.5,15); cx.closePath(); cx.fill();
        });
        SPRITES.fence = c;
    }

    // 冰柱 - 渐变晶莹
    {
        const c = createCanvas(16,30), cx = c.getContext('2d');
        // 主体渐变
        const iceG = cx.createLinearGradient(4,0,12,0);
        iceG.addColorStop(0,'#88B8D8'); iceG.addColorStop(0.3,'#C0E0F0'); iceG.addColorStop(0.7,'#B0D0E8'); iceG.addColorStop(1,'#80A8C8');
        cx.fillStyle=iceG;
        cx.beginPath(); cx.moveTo(4,0); cx.lineTo(8,28); cx.lineTo(12,0); cx.closePath(); cx.fill();
        // 内部高光
        const hlG = cx.createLinearGradient(6,0,9,0);
        hlG.addColorStop(0,'rgba(255,255,255,0.1)'); hlG.addColorStop(0.5,'rgba(255,255,255,0.35)'); hlG.addColorStop(1,'rgba(255,255,255,0.1)');
        cx.fillStyle=hlG;
        cx.beginPath(); cx.moveTo(6,0); cx.lineTo(8,22); cx.lineTo(9,0); cx.closePath(); cx.fill();
        // 闪光点
        cx.fillStyle='rgba(255,255,255,0.6)';
        cx.beginPath(); cx.arc(7,4,1,0,Math.PI*2); cx.fill();
        cx.beginPath(); cx.arc(8,10,0.7,0,Math.PI*2); cx.fill();
        // 底部水滴
        cx.fillStyle='#A0C8E0';
        cx.beginPath(); cx.arc(8,29,1,0,Math.PI*2); cx.fill();
        SPRITES.icicle = c;
    }

    // 雪人 - 渐变圆润
    {
        const c = createCanvas(30,40), cx = c.getContext('2d');
        // 地面阴影
        cx.fillStyle='rgba(0,0,40,0.06)';
        cx.beginPath(); cx.ellipse(15,38,12,3,0,0,Math.PI*2); cx.fill();
        // 底球 - 渐变
        const b1G = cx.createRadialGradient(13,30,1,15,32,10);
        b1G.addColorStop(0,'#FFFFFF'); b1G.addColorStop(0.5,'#EEF4FC'); b1G.addColorStop(1,'#D0D8E4');
        cx.fillStyle=b1G; cx.beginPath(); cx.arc(15,32,10,0,Math.PI*2); cx.fill();
        // 中球 - 渐变
        const b2G = cx.createRadialGradient(13,18,0.5,15,20,7);
        b2G.addColorStop(0,'#FFFFFF'); b2G.addColorStop(0.5,'#F0F6FE'); b2G.addColorStop(1,'#D8E0EC');
        cx.fillStyle=b2G; cx.beginPath(); cx.arc(15,20,7,0,Math.PI*2); cx.fill();
        // 头 - 渐变
        const b3G = cx.createRadialGradient(13,9,0.5,15,11,5);
        b3G.addColorStop(0,'#FFFFFF'); b3G.addColorStop(0.5,'#F4F8FE'); b3G.addColorStop(1,'#E0E8F4');
        cx.fillStyle=b3G; cx.beginPath(); cx.arc(15,11,5,0,Math.PI*2); cx.fill();
        // 眼 - 带高光
        [[13,10],[17,10]].forEach(([ex,ey])=>{
            cx.fillStyle='#1A1A1A'; cx.beginPath(); cx.arc(ex,ey,1.2,0,Math.PI*2); cx.fill();
            cx.fillStyle='#FFF'; cx.beginPath(); cx.arc(ex-0.3,ey-0.3,0.4,0,Math.PI*2); cx.fill();
        });
        // 胡萝卜鼻 - 渐变
        const noseG = cx.createLinearGradient(15,12,20,11);
        noseG.addColorStop(0,'#E08030'); noseG.addColorStop(1,'#CC6020');
        cx.fillStyle=noseG;
        cx.beginPath(); cx.moveTo(15,11.5); cx.lineTo(21,11); cx.lineTo(15,12.5); cx.closePath(); cx.fill();
        // 帽子 - 渐变
        const hatG = cx.createLinearGradient(12,0,12,6);
        hatG.addColorStop(0,'#444'); hatG.addColorStop(1,'#222');
        cx.fillStyle=hatG; cx.fillRect(12,2,6,4);
        cx.fillStyle='#333'; cx.fillRect(10,5,10,2);
        // 帽带
        cx.fillStyle='#CC2222'; cx.fillRect(12,4,6,1);
        // 围巾 - 渐变
        const scarfG = cx.createLinearGradient(10,15,10,21);
        scarfG.addColorStop(0,'#DD2222'); scarfG.addColorStop(1,'#AA1818');
        cx.fillStyle=scarfG; cx.fillRect(10,15,10,2);
        cx.fillRect(18,15,3,6);
        // 围巾尾端
        cx.fillStyle='#BB1818'; cx.fillRect(18,20,3,1);
        // 手臂（树枝） - 更自然
        cx.strokeStyle='#5A4030'; cx.lineWidth=2;
        cx.beginPath(); cx.moveTo(8,20); cx.quadraticCurveTo(4,17,2,14); cx.stroke();
        cx.beginPath(); cx.moveTo(3,16); cx.lineTo(1,14); cx.stroke();
        cx.beginPath(); cx.moveTo(22,20); cx.quadraticCurveTo(26,17,28,14); cx.stroke();
        cx.beginPath(); cx.moveTo(27,16); cx.lineTo(29,14); cx.stroke();
        // 纽扣
        cx.fillStyle='#333';
        [20,24,28].forEach(y=>{cx.beginPath(); cx.arc(15,y,0.8,0,Math.PI*2); cx.fill();});
        SPRITES.snowman = c;
    }
}

// ---- UI图标精灵 - 渐变精致 ----
function generateUISprites() {
    const sz = 28;
    SPRITES.icons = {};

    // 木材 - 可爱的圆木段（截面年轮+树皮）
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      // 圆木主体 - 树皮（横放的原木段）
      const barkG=cx.createLinearGradient(3,10,3,22);
      barkG.addColorStop(0,'#8B6540'); barkG.addColorStop(0.3,'#7A5430'); barkG.addColorStop(0.7,'#6A4420'); barkG.addColorStop(1,'#5A3410');
      cx.fillStyle=barkG;
      // 圆柱体侧面
      cx.beginPath(); cx.moveTo(10,8); cx.lineTo(25,8); cx.lineTo(25,22); cx.lineTo(10,22); cx.closePath(); cx.fill();
      // 右端截面（椭圆）- 露出年轮
      const faceG=cx.createRadialGradient(25,14,0,25,15,8);
      faceG.addColorStop(0,'#E8D0A0'); faceG.addColorStop(0.2,'#D4B880'); faceG.addColorStop(0.5,'#C0A060'); faceG.addColorStop(0.75,'#A88840'); faceG.addColorStop(1,'#8B6530');
      cx.fillStyle=faceG;
      cx.beginPath(); cx.ellipse(25,15,7,8,0,0,Math.PI*2); cx.fill();
      // 年轮圈
      cx.strokeStyle='rgba(120,80,30,0.25)'; cx.lineWidth=0.8;
      cx.beginPath(); cx.ellipse(25,15,5,6,0,0,Math.PI*2); cx.stroke();
      cx.beginPath(); cx.ellipse(25,15,3,3.5,0,0,Math.PI*2); cx.stroke();
      // 中心点
      cx.fillStyle='#D8C090'; cx.beginPath(); cx.arc(25,15,1.5,0,Math.PI*2); cx.fill();
      // 左端截面（半椭圆，部分可见）
      const face2G=cx.createRadialGradient(10,14,0,10,15,6);
      face2G.addColorStop(0,'#D8C090'); face2G.addColorStop(0.5,'#B89860'); face2G.addColorStop(1,'#8B6530');
      cx.fillStyle=face2G;
      cx.beginPath(); cx.ellipse(10,15,5,8,0,Math.PI*0.5,Math.PI*1.5); cx.fill();
      // 树皮纹理
      cx.strokeStyle='rgba(60,30,5,0.15)'; cx.lineWidth=0.6;
      cx.beginPath(); cx.moveTo(12,9); cx.lineTo(12,21); cx.stroke();
      cx.beginPath(); cx.moveTo(17,8); cx.lineTo(17,22); cx.stroke();
      cx.beginPath(); cx.moveTo(22,8); cx.lineTo(22,22); cx.stroke();
      // 树皮高光（圆柱体感）
      cx.fillStyle='rgba(255,255,255,0.08)';
      cx.fillRect(11,8,14,4);
      // 小枝叶装饰
      cx.fillStyle='#5A9A3A';
      cx.beginPath(); cx.ellipse(8,8,3,2,-0.4,0,Math.PI*2); cx.fill();
      cx.fillStyle='#4A8A2A';
      cx.beginPath(); cx.ellipse(6,9,2,1.5,-0.6,0,Math.PI*2); cx.fill();
      SPRITES.icons.wood=c; }
    // 石头 - 渐变立体
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      const sG=cx.createRadialGradient(11,13,1,14,16,10);
      sG.addColorStop(0,'#B0B8C0'); sG.addColorStop(0.5,'#808890'); sG.addColorStop(1,'#505860');
      cx.fillStyle=sG; cx.beginPath(); cx.ellipse(14,16,10,8,0,0,Math.PI*2); cx.fill();
      cx.fillStyle='rgba(255,255,255,0.15)'; cx.beginPath(); cx.ellipse(11,13,4,3,-0.3,0,Math.PI*2); cx.fill();
      cx.fillStyle='#606870'; cx.beginPath(); cx.ellipse(17,18,4,3,0.3,0,Math.PI*2); cx.fill();
      SPRITES.icons.stone=c; }
    // 煤炭 - 发光渐变
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      const cG=cx.createRadialGradient(12,14,1,14,16,9);
      cG.addColorStop(0,'#3A3A3A'); cG.addColorStop(0.5,'#2A2A2A'); cG.addColorStop(1,'#1A1A1A');
      cx.fillStyle=cG; cx.beginPath(); cx.ellipse(14,16,9,7,0,0,Math.PI*2); cx.fill();
      cx.globalAlpha=0.5;
      const eG=cx.createRadialGradient(12,14,0,12,14,3);
      eG.addColorStop(0,'#FF8800'); eG.addColorStop(1,'rgba(255,100,0,0)');
      cx.fillStyle=eG; cx.beginPath(); cx.ellipse(12,14,3,2,0,0,Math.PI*2); cx.fill();
      const eG2=cx.createRadialGradient(16,16,0,16,16,2);
      eG2.addColorStop(0,'#FF6600'); eG2.addColorStop(1,'rgba(255,80,0,0)');
      cx.fillStyle=eG2; cx.beginPath(); cx.ellipse(16,16,2,1.5,0.5,0,Math.PI*2); cx.fill();
      cx.globalAlpha=1;
      SPRITES.icons.coal=c; }
    // 铁矿 - 金属渐变
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      const iG=cx.createRadialGradient(11,13,1,14,16,9);
      iG.addColorStop(0,'#8A9AAA'); iG.addColorStop(0.5,'#6A7A8A'); iG.addColorStop(1,'#4A5A6A');
      cx.fillStyle=iG; cx.beginPath(); cx.ellipse(14,16,9,7,0,0,Math.PI*2); cx.fill();
      cx.fillStyle='rgba(255,255,255,0.15)'; cx.beginPath(); cx.ellipse(11,13,4,3,-0.2,0,Math.PI*2); cx.fill();
      // 金属闪光
      cx.fillStyle='#AABBCC'; cx.fillRect(10,13,3,1); cx.fillRect(14,15,2,1);
      SPRITES.icons.iron=c; }
    // 水晶 - 宝石渐变
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      // 光晕
      const gG=cx.createRadialGradient(14,14,0,14,14,10);
      gG.addColorStop(0,'rgba(150,80,220,0.15)'); gG.addColorStop(1,'rgba(0,0,0,0)');
      cx.fillStyle=gG; cx.fillRect(0,0,sz,sz);
      const crG=cx.createLinearGradient(8,4,20,24);
      crG.addColorStop(0,'#CC99FF'); crG.addColorStop(0.5,'#AA66DD'); crG.addColorStop(1,'#7744AA');
      cx.fillStyle=crG;
      cx.beginPath(); cx.moveTo(14,4); cx.lineTo(20,14); cx.lineTo(14,24); cx.lineTo(8,14); cx.closePath(); cx.fill();
      cx.fillStyle='rgba(255,255,255,0.25)';
      cx.beginPath(); cx.moveTo(14,6); cx.lineTo(11,14); cx.lineTo(14,20); cx.closePath(); cx.fill();
      cx.fillStyle='#FFF'; cx.globalAlpha=0.6;
      cx.beginPath(); cx.arc(12,9,1.5,0,Math.PI*2); cx.fill(); cx.globalAlpha=1;
      SPRITES.icons.crystal=c; }
    // 生肉 - 渐变鲜嫩
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      const mG=cx.createRadialGradient(12,12,1,14,14,8);
      mG.addColorStop(0,'#F08080'); mG.addColorStop(0.5,'#E06060'); mG.addColorStop(1,'#B04040');
      cx.fillStyle=mG; cx.beginPath(); cx.ellipse(14,14,8,6,0.3,0,Math.PI*2); cx.fill();
      cx.fillStyle='rgba(255,200,200,0.3)'; cx.beginPath(); cx.ellipse(11,11,4,3,0,0,Math.PI*2); cx.fill();
      cx.fillStyle='#F5F5DC'; cx.beginPath(); cx.ellipse(18,18,3,2,0.5,0,Math.PI*2); cx.fill();
      SPRITES.icons.meat=c; }
    // 熟肉 - 渐变焦香
    { const c=createCanvas(sz,sz),cx=c.getContext('2d');
      const mG=cx.createRadialGradient(12,12,1,14,14,8);
      mG.addColorStop(0,'#D89060'); mG.addColorStop(0.5,'#C87040'); mG.addColorStop(1,'#A05020');
      cx.fillStyle=mG; cx.beginPath(); cx.ellipse(14,14,8,6,0.3,0,Math.PI*2); cx.fill();
      cx.fillStyle='rgba(255,200,150,0.2)'; cx.beginPath(); cx.ellipse(11,11,4,3,0,0,Math.PI*2); cx.fill();
      cx.fillStyle='#F5F5DC'; cx.beginPath(); cx.ellipse(18,18,3,2,0.5,0,Math.PI*2); cx.fill();
      // 烤痕
      cx.strokeStyle='rgba(100,40,10,0.3)'; cx.lineWidth=1;
      cx.beginPath();cx.moveTo(9,13);cx.lineTo(17,13);cx.stroke();
      cx.beginPath();cx.moveTo(8,11);cx.lineTo(14,11);cx.stroke();
      SPRITES.icons.cookedMeat=c; }
}

// ---- 家园相关精灵 - 渐变精致 ----
function generateHomeSprites() {
    // 建造点标记（未建造）- 更柔和的光晕
    {
        const c = createCanvas(48,48), cx = c.getContext('2d');
        // 底部光晕
        const gG = cx.createRadialGradient(24,24,5,24,24,22);
        gG.addColorStop(0,'rgba(79,195,247,0.18)'); gG.addColorStop(0.7,'rgba(79,195,247,0.08)'); gG.addColorStop(1,'rgba(79,195,247,0)');
        cx.fillStyle=gG; cx.fillRect(0,0,48,48);
        // 虚线圆
        cx.strokeStyle='rgba(79,195,247,0.5)'; cx.lineWidth=2; cx.setLineDash([4,4]);
        cx.beginPath(); cx.arc(24,24,20,0,Math.PI*2); cx.stroke();
        cx.setLineDash([]);
        // 内圈填充
        cx.fillStyle='rgba(79,195,247,0.12)';
        cx.beginPath(); cx.arc(24,24,18,0,Math.PI*2); cx.fill();
        // 十字标记 - 渐变
        cx.fillStyle='rgba(79,195,247,0.5)';
        cx.beginPath(); cx.moveTo(20,12); cx.lineTo(28,12); cx.lineTo(28,15); cx.lineTo(20,15); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(20,33); cx.lineTo(28,33); cx.lineTo(28,36); cx.lineTo(20,36); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(9,21); cx.lineTo(12,21); cx.lineTo(12,27); cx.lineTo(9,27); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(36,21); cx.lineTo(39,21); cx.lineTo(39,27); cx.lineTo(36,27); cx.closePath(); cx.fill();
        // 中心加号
        cx.fillStyle='rgba(79,195,247,0.35)';
        cx.fillRect(22,20,4,8);
        cx.fillRect(20,22,8,4);
        SPRITES.buildSpot = c;
    }
    // 建造进度环 - 渐变金色
    {
        const c = createCanvas(60,60), cx = c.getContext('2d');
        // 底部光晕
        const gG = cx.createRadialGradient(30,30,10,30,30,28);
        gG.addColorStop(0,'rgba(255,215,0,0.1)'); gG.addColorStop(1,'rgba(255,215,0,0)');
        cx.fillStyle=gG; cx.fillRect(0,0,60,60);
        // 进度环
        const pG = cx.createLinearGradient(0,5,60,55);
        pG.addColorStop(0,'#FFE066'); pG.addColorStop(0.5,'#FFD700'); pG.addColorStop(1,'#CC9900');
        cx.strokeStyle=pG; cx.lineWidth=3;
        cx.beginPath(); cx.arc(30,30,25,-Math.PI/2,Math.PI*1.5); cx.stroke();
        // 内部刻度点
        cx.fillStyle='rgba(255,215,0,0.3)';
        for(let i=0;i<8;i++){
            const a=-Math.PI/2+i*Math.PI/4;
            cx.beginPath(); cx.arc(30+Math.cos(a)*22,30+Math.sin(a)*22,1.5,0,Math.PI*2); cx.fill();
        }
        SPRITES.buildProgress = c;
    }
}
