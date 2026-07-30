// ==================== GRAFIK-ERWEITERUNGEN ====================

// Partikel-Klasse für Effekte
class Particle {
    constructor(x, y, type = 'star', color = '#FFD700', size = 10) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.color = color;
        this.size = size;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = -Math.random() * 5 - 2;
        this.life = 60;
        this.alpha = 1;
        this.rotation = 0;
        this.scale = 1;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        this.alpha = this.life / 60;
        this.rotation += 0.1;
        this.scale = this.life / 60;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.scale(this.scale, this.scale);
        
        switch (this.type) {
            case 'star':
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                    ctx.lineTo(Math.cos(angle) * this.size, Math.sin(angle) * this.size);
                }
                ctx.closePath();
                ctx.fill();
                break;
            case 'heart':
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.bezierCurveTo(
                    this.size, -this.size, 
                    this.size, 0, 
                    0, this.size
                );
                ctx.bezierCurveTo(
                    -this.size, 0, 
                    -this.size, -this.size, 
                    0, -this.size
                );
                ctx.closePath();
                ctx.fill();
                break;
            case 'spark':
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
                break;
        }
        ctx.restore();
    }
}

// Tresen zeichnen (Holztextur)
function drawTresen(ctx, width, height) {
    const tresenY = height * 0.25;
    const tresenHeight = height * 0.6;
    
    // Holztextur
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(0, tresenY, width, tresenHeight);
    
    // Holzmaserung
    ctx.strokeStyle = '#8D6E63';
    ctx.lineWidth = 1;
    
    // Horizontale Linien
    for (let i = 0; i < 10; i++) {
        const y = tresenY + (i * tresenHeight / 10) + Math.sin(i * 0.5) * 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y + Math.sin(i * 0.3) * 5);
        ctx.stroke();
    }
    
    // Vertikale Linien
    ctx.strokeStyle = '#6D4C41';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 20; i++) {
        const x = (i * width / 20) + Math.sin(i * 0.7) * 3;
        ctx.beginPath();
        ctx.moveTo(x, tresenY);
        ctx.lineTo(x + Math.sin(i * 0.4) * 2, tresenY + tresenHeight);
        ctx.stroke();
    }
}

// Bierkrug zeichnen (animiert)
function drawMug(ctx, width, height, mugState, mugTimer) {
    const mugWidth = width * 0.3;
    const mugHeight = height * 0.28;
    let ty = height * 0.72;
    const centerX = width / 2;
    
    if (mugTimer > 0) {
        if (mugState === 'toast') ty -= (height * 0.06);
        if (mugState === 'refuse') centerX -= (width * 0.15);
        if (mugState === 'discuss') {
            ty += Math.sin(mugTimer * 0.5) * 5;
        }
    }
    
    // Krug zeichnen
    ctx.save();
    ctx.translate(centerX, ty);
    
    // Krug-Körper
    ctx.fillStyle = '#8D6E63';
    ctx.fillRect(-mugWidth / 2, 0, mugWidth, mugHeight * 0.7);
    
    // Krug-Henkel
    ctx.strokeStyle = '#5D4037';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-mugWidth / 2, mugHeight * 0.3, mugWidth * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    
    // Krug-Oberseite (Bier)
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(-mugWidth / 2 + 5, 5, mugWidth - 10, mugHeight * 0.2);
    
    // Glanz-Effekt beim Anstoßen
    if (mugState === 'toast' && mugTimer % 5 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(0, mugHeight * 0.1, mugWidth * 0.3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.restore();
}

// Gast mit Wobble-Effekt zeichnen
function drawGuestWithWobble(ctx, guest, width, height) {
    const imgH = height * 0.22;
    const centerX = width / 2 + guest.wobbleOffset;
    const textY = guest.y + imgH / 2 + 5;
    
    // 1. Gast-Avatar zeichnen
    const avatarSize = 60;
    const avatarY = guest.y + imgH * 0.3;
    
    // Glow-Effekt
    ctx.save();
    ctx.filter = 'blur(5px)';
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(centerX, avatarY, avatarSize / 2 + 5, 0, Math.PI * 2);
    ctx.fillStyle = guest.type === 'nazi' ? '#e42441' : 
                    (guest.type === 'problematic' ? '#e9b628' : '#8300e9');
    ctx.fill();
    ctx.restore();
    
    // Haupt-Avatar
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, avatarY, avatarSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = guest.type === 'nazi' ? '#e42441' : 
                    (guest.type === 'problematic' ? '#e9b628' : '#8300e9');
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Emoji
    ctx.font = `bold ${avatarSize * 0.6}px Alata-Regular`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = guest.type === 'problematic' ? '#002808' : 'white';
    ctx.fillText(guest.avatarEmoji, centerX, avatarY);
    ctx.restore();
    
    // Text
    const fontSize = Math.max(18, height / 35);
    ctx.font = `bold ${fontSize}px Alata-Regular`;
    ctx.textAlign = 'center';
    const textWidth = ctx.measureText(guest.quote).width;
    
    // Hintergrund-Balken
    ctx.fillStyle = 'rgba(0, 40, 8, 0.4)';
    ctx.fillRect(
        centerX - textWidth / 2 - 10,
        textY - 25,
        textWidth + 20,
        40
    );
    
    // Text
    ctx.fillStyle = 'white';
    ctx.shadowBlur = 4;
    ctx.shadowColor = 'black';
    ctx.fillText(guest.quote, centerX, textY);
    ctx.shadowBlur = 0;
}

// Partikel spawnen
function spawnParticles(x, y, type, count = 5, particlesArray) {
    for (let i = 0; i < count; i++) {
        const color = type === 'correct' ? '#FFD700' : 
                     type === 'wrong' ? '#FF6347' : 
                     '#FFFFFF';
        const particleType = type === 'correct' ? 'star' : 
                           type === 'wrong' ? 'spark' : 'heart';
        particlesArray.push(new Particle(x, y, particleType, color));
    }
}

// Tresen-Linien aktualisieren
function updateTresenLines(tresenLineStart, tresenLineEnd, height) {
    tresenLineStart.style.top = `${height * 0.25}px`;
    tresenLineEnd.style.top = `${height * 0.85}px`;
}

// Tresen positionieren
function updateTresen(tresen, width, height) {
    tresen.style.top = `${height * 0.25}px`;
    tresen.style.height = `${height * 0.6}px`;
}
