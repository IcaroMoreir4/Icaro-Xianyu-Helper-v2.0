/* Icaro Xianyu Helper - Software Original por Icaro
   GitHub: https://github.com/IcaroMoreir4
   Versão: v1.9.1 (Base Estável) + CSSBuy + Bateria Anti-Ciclos + Eficiência
   Licença: Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)
*/

console.log("%c Icaro Xianyu Helper v1.9.1 - Ativo ", "color: #ffda00; background: #2c3e50; font-weight: bold; font-size: 14px;");

// --- 1. CONFIGURAÇÕES ---
let taxaYuanReal = 1.22;
const LINK_GITHUB = "https://github.com/IcaroMoreir4";
const ICONE_GITHUB_MINIMAL = "https://img.icons8.com/ios-filled/50/ffffff/github.png";
const LINK_INSTAGRAM = "https://www.instagram.com/icaro_moreira_/";
const ICONE_INSTAGRAM = "https://img.icons8.com/color/50/instagram-new.png";
const FOTO_GRUPO_LOCAL = chrome.runtime.getURL('logo.png'); 

// --- 2. BLOQUEIO SILENCIOSO E ESTILOS ---
const injectSilencerStyles = () => {
    if (document.getElementById('icaro-silencer-styles')) return;
    const style = document.createElement('style');
    style.id = 'icaro-silencer-styles';
    style.innerHTML = `
        .ant-modal-root, .ant-modal-mask, .ant-modal-wrap, 
        .loginCon--d9IpwYeU, .login-modal-wrapper, [role="dialog"],
        .ant-modal, .login-iframe-wrap--gc03OP5a, .closeIconBg--cubvOqVh { 
            display: none !important; visibility: hidden !important; pointer-events: none !important; opacity: 0 !important;
        }
        html, body { overflow: auto !important; height: auto !important; position: relative !important; }
        @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
        
        /* Premium UI Utility Classes */
        .icaro-clickable { cursor: pointer !important; transition: transform 0.2s ease, filter 0.2s ease; }
        .icaro-clickable:hover { transform: scale(1.05); filter: brightness(1.15); }
        .icaro-clickable:active { transform: scale(0.95); }

        .icaro-minimized { 
            width: 60px !important; height: 60px !important; padding: 0 !important; 
            background-color: rgba(44, 62, 80, 0.45) !important; border: 2.5px solid #ffda00 !important;
            box-shadow: 0 12px 40px rgba(0,0,0,0.5) !important; display: flex !important;
            align-items: center !important; justify-content: center !important;
            overflow: hidden !important; cursor: pointer; transition: 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
            border-radius: 50% !important; backdrop-filter: blur(15px) !important; -webkit-backdrop-filter: blur(15px) !important;
        }
        .icaro-minimized .icaro-content, .icaro-minimized #btn-minimize, .icaro-minimized #icaro-header-title, .icaro-minimized a, .icaro-minimized hr { display: none !important; }
        .icaro-minimized > div:first-child { margin: 0 !important; padding: 0 !important; border: none !important; display: flex !important; align-items: center !important; justify-content: center !important; width: 100% !important; height: 100% !important; background: transparent !important; }
        .icaro-minimized > div:first-child > div:first-child { margin: 0 !important; padding: 0 !important; gap: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; }
        .icaro-minimized .icaro-logo-main { width: 40px !important; height: 40px !important; margin: 0 !important; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.5)); border-radius: 8px !important; }
        
        #btn-minimize {
            cursor: pointer; width: 32px; height: 32px; font-weight: 900; color: #fff; font-size: 20px; 
            background: #ff4d4f; border: none; border-radius: 8px; display: flex; align-items: center; justify-content: center;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: 0 4px 12px rgba(255, 77, 79, 0.3);
            line-height: 0; padding-bottom: 4px; margin-left: auto;
        }
        #btn-minimize:hover { background: #ff7875; transform: scale(1.15); box-shadow: 0 6px 16px rgba(255, 77, 79, 0.4); }
        
        #icaro-translate-btn {
            background: linear-gradient(135deg, #10b981, #3b82f6); border: none; color: #fff; font-size: 14px; font-weight: 800;
            border-radius: 10px; cursor: pointer; padding: 12px 16px; transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3); display: flex; align-items: center; justify-content: center; 
            width: 100%; margin-top: 15px; letter-spacing: 0.5px; text-transform: uppercase;
        }
        #icaro-translate-btn:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4); filter: brightness(1.1); }
        #icaro-translate-btn:active { transform: translateY(1px); }
        
        #taxa-manual {
            cursor: pointer; transition: all 0.3s ease; outline: none;
            background: rgba(255,255,255,0.1) !important; border: 1.5px solid rgba(255,255,255,0.2) !important;
            color: #5efb6e !important; font-size: 15px !important; font-weight: 900 !important;
            border-radius: 8px !important; text-align: center !important; padding: 6px !important; width: 65px !important;
        }
        #taxa-manual:hover { border-color: #5efb6e !important; background: rgba(94, 251, 110, 0.1) !important; }
        #taxa-manual:focus { border-color: #5efb6e !important; box-shadow: 0 0 0 3px rgba(94, 251, 110, 0.2) !important; }
    `;
    document.head.appendChild(style);
};

// --- 3. CONVERSOR DE PREÇO ---
const convertPrice = (badge) => {
    const priceEl = document.querySelector('[class*="priceText--"]') || 
                    document.querySelector('[class*="price--"]') ||
                    document.querySelector('.price--OEWLbcxC');
    
    if (!priceEl) return;
    const oldSection = document.getElementById('price-conv-section');
    if (oldSection) oldSection.remove();

    const rawText = priceEl.innerText.replace(/¥/g, '').trim();
    let displayReal = "";

    if (rawText.includes('-')) {
        const partes = rawText.split('-').map(p => parseFloat(p.replace(/[^\d.]/g, '')));
        const realMin = (partes[0] / taxaYuanReal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const realMax = (partes[1] / taxaYuanReal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        displayReal = `${realMin} - ${realMax}`;
    } else {
        const valorYuan = parseFloat(rawText.replace(/[^\d.]/g, ''));
        displayReal = (valorYuan / taxaYuanReal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    const priceDiv = document.createElement('div');
    priceDiv.id = 'price-conv-section';
    priceDiv.className = 'icaro-content'; 
    priceDiv.innerHTML = `
        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.15); margin: 15px 0;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; background: rgba(0,0,0,0.2); padding: 10px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <span style="font-size: 14px; font-weight: 800; color: #5efb6e; letter-spacing: 0.5px;">💰 COTAÇÃO R$:</span>
            <input type="number" id="taxa-manual" step="0.01" value="${taxaYuanReal}">
        </div>
        <div style="background: rgba(0,0,0,0.4); padding: 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); margin-bottom: 15px;">
            <div style="font-size: 11px; font-weight: bold; color: rgba(255,255,255,0.6); text-transform: uppercase; margin-bottom: 4px;">Valor em R$:</div>
            <div style="font-size: 18px; font-weight: 900; color: #5efb6e;">${displayReal}</div>
        </div>
        <button id="icaro-translate-btn" class="icaro-clickable">🇧🇷 TRADUZIR PÁGINA</button>
    `;
    badge.appendChild(priceDiv);

    // Injeta o valor em reais na página
    let inlinePrice = document.getElementById('icaro-inline-price');
    if (!inlinePrice) {
        inlinePrice = document.createElement('div');
        inlinePrice.id = 'icaro-inline-price';
        inlinePrice.style.cssText = "color: #4CAF50; font-size: 16px; font-weight: bold; margin-top: 4px;";
        priceEl.parentElement.appendChild(inlinePrice);
    }
    inlinePrice.innerText = `🇧🇷 Aproximadamente ${displayReal}`;

    document.getElementById('taxa-manual').addEventListener('change', (e) => {
        taxaYuanReal = parseFloat(e.target.value) || 1.22;
        convertPrice(badge);
    });

    const translateBtn = document.getElementById('icaro-translate-btn');
    if (translateBtn) {
        translateBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (translateBtn.innerText === "TRADUZINDO...") return;
            translateBtn.innerText = "TRADUZINDO...";
            
            try {
                const descElements = document.querySelectorAll('.desc--GaIUKUQY, [class*="desc--"], [class*="detail--"], [class*="description--"]');
                for (const desc of descElements) {
                    if (desc.innerText.trim() && !desc.getAttribute('data-icaro-translated')) {
                        const translatedDesc = await translateText(desc.innerText);
                        desc.innerHTML = `<div style="background: rgba(76, 175, 80, 0.1); border-left: 4px solid #4CAF50; padding: 10px; margin-bottom: 15px; border-radius: 0 8px 8px 0; color: #4CAF50; font-weight: bold;">[TRADUÇÃO AUTOMÁTICA]</div>` + (translatedDesc || '').replace(/\n/g, '<br>');
                        desc.setAttribute('data-icaro-translated', 'true');
                    }
                }

                const labelsContainer = document.querySelector('.labels--ndhPFgp8') || document.querySelector('[class*="labels--"]');
                if (labelsContainer) {
                    const items = labelsContainer.children;
                    for (let i = 0; i < items.length; i++) {
                        const item = items[i];
                        const labelEl = item.querySelector('[class*="label--"]');
                        const valueEl = item.querySelector('[class*="value--"]');
                        if (labelEl && valueEl) {
                            const lblText = labelEl.innerText.replace(/\s+/g, '');
                            const valText = valueEl.innerText;
                            if (lblText) labelEl.innerHTML = `<span style="font-weight: 800;">${await translateText(lblText)}</span>`;
                            if (valText) valueEl.innerText = await translateText(valText);
                        }
                    }
                }

                translateBtn.innerText = "✅ PÁGINA TRADUZIDA";
                translateBtn.style.opacity = "0.7";
                translateBtn.style.background = "#2c3e50";
                translateBtn.style.cursor = "default";
            } catch (err) {
                console.error("Erro na tradução inline:", err);
                translateBtn.innerText = "❌ ERRO AO TRADUZIR";
            }
        });
    }
};

// --- 3.5. TRADUTOR ---
const translateText = async (text) => {
    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=pt&dt=t&q=${encodeURIComponent(text)}`;
        const res = await fetch(url);
        const data = await res.json();
        return data[0].map(item => item[0]).join('');
    } catch (e) {
        console.error("Erro na tradução:", e);
        return "Erro ao traduzir.";
    }
};

// --- 4. SCANNER DE HARDWARE (BATERIA ANTI-CICLOS + EFICIÊNCIA) ---
const analyzeProduct = (badge) => {
    const desc = document.querySelector('.desc--GaIUKUQY, [class*="desc--"], [class*="detail--"], [class*="description--"]');
    const labels = document.querySelector('.labels--ndhPFgp8');
    if (!desc && !labels) return;
    if (document.getElementById('product-analysis-section')) return;

    const fullText = ((desc ? desc.innerText : "") + " " + (labels ? labels.innerText : "")).toLowerCase();
    const hasMDM = /mdm|监管|绕过|bypass|enterprise|配置锁|管理锁/i.test(fullText);
    if (hasMDM) badge.style.backgroundColor = "#c0392b";

    const caps = fullText.match(/(\d+)(gb|tb)/gi) || [];
    let ram = "não encontrada", ssd = "não encontrada";
    if (caps.length > 0) {
        const sorted = caps.map(c => ({ t: c, v: parseInt(c) * (c.toLowerCase().includes('tb') ? 1024 : 1) })).sort((a,b) => a.v - b.v);
        ram = sorted[0].t.toUpperCase();
        ssd = sorted[sorted.length - 1].t.toUpperCase();
    }

    // --- LÓGICA DE VERSÃO DO IPHONE ---
    let versao = "não encontrada";
    if (/国行|国版|中国版|大陆版|中行|内地版/.test(fullText)) versao = "🇨🇳 Chinesa (国行)";
    else if (/美版|美国版|北美版|港版|港行|韩版|日版|亚太版|国际版|全球版/.test(fullText)) versao = "🌍 Global/Internacional";
    else if (/水货|外版|欧版|日版|韩版|港版/.test(fullText)) versao = "🌍 Importada";
    else if (/unlocked|factory unlocked|international|global version/i.test(fullText)) versao = "🌍 Global/Unlocked";
    else if (/china version|chinese version|china mainland/i.test(fullText)) versao = "🇨🇳 Chinesa";
    else if (/usa|america|us version/i.test(fullText)) versao = "🇺🇸 Americana";

    // --- LÓGICA DE DESBLOQUEIO ---
    let desbloqueado = "não encontrada";
    if (/unlocked|factory unlocked|sim free|no carrier|carrier free|unlocked phone|fully unlocked|permanently unlocked/i.test(fullText)) desbloqueado = "✅ Desbloqueado";
    else if (/已解锁|解锁|无锁|无运营商|解锁版|全网通/.test(fullText)) desbloqueado = "✅ Desbloqueado (已解锁)";
    else if (/locked|carrier locked|sim locked|network locked|locked to|at&t|verizon|t-mobile|sprint/i.test(fullText)) desbloqueado = "🔒 Bloqueado";
    else if (/有锁|锁机|运营商锁|网络锁|合约机/.test(fullText)) desbloqueado = "🔒 Bloqueado (有锁)";

    // --- LÓGICA DE BATERIA BLINDADA ---
    let bateria = "não encontrada";
    const healthMatch = fullText.match(/(?:健康|容量|寿命|效率)[^\d]{0,10}?(\d{2,3})/);
    if (healthMatch && parseInt(healthMatch[1]) <= 100) {
        bateria = healthMatch[1] + "%";
    } else {
        const batPctMatch = fullText.match(/电池[^\d]{0,20}?(\d{2,3})\s?%/);
        if (batPctMatch && parseInt(batPctMatch[1]) <= 100) {
            bateria = batPctMatch[1] + "%";
        } else {
            const genericPct = fullText.match(/(\d{2,3})\s?%/);
            if (genericPct && parseInt(genericPct[1]) <= 100) {
                bateria = genericPct[1] + "%";
            } else {
                const batMatches = fullText.match(/电池[^\d]{0,30}?(\d{2,3})/g);
                if (batMatches) {
                    for (let m of batMatches) {
                        if (m.includes('循环')) continue;
                        let num = parseInt(m.match(/\d+/)[0]);
                        if (num > 0 && num <= 100) {
                            bateria = num + "%";
                            break;
                        }
                    }
                }
            }
        }
    }

    const section = document.createElement('div');
    section.id = 'product-analysis-section';
    section.className = 'icaro-content'; 
    section.innerHTML = `
        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.15); margin: 15px 0;">
        <div style="font-weight: 900; font-size: 13px; color: #ffd700; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1px;">📦 Especificações:</div>
        <ul style="margin: 0; padding-left: 5px; font-size: 13px; list-style: none; line-height: 2; color: rgba(255,255,255,0.9);">
            ${hasMDM ? `<li style="font-weight: 900; animation: blink 1s infinite; color: #ff4d4f; border: 1.5px solid #ff4d4f; padding: 6px 10px; border-radius: 8px; margin-bottom: 12px; background: rgba(255,77,79,0.1); text-align: center;">🚨 MDM DETECTADO</li>` : ""}
            <li><span style="display: inline-block; width: 22px;">🌍</span> Versão: <strong style="color: #fff;">${versao}</strong></li>
            <li><span style="display: inline-block; width: 22px;">🔗</span> Status: <strong style="color: #fff;">${desbloqueado}</strong></li>
            <li><span style="display: inline-block; width: 22px;">💻</span> Memória: <strong style="color: #fff;">${ram} | ${ssd}</strong></li>
            <li><span style="display: inline-block; width: 22px;">🔧</span> Original: <strong style="color: #fff;">${fullText.includes('无拆') ? "✅ Sim" : "⚠️ Verif."}</strong></li>
            <li><span style="display: inline-block; width: 22px;">🔋</span> Bateria: <strong style="color: #5efb6e;">${bateria}</strong></li>
        </ul>
    `;
    badge.appendChild(section);
};

// --- 5. BADGE PRINCIPAL COM TOGGLE E LÓGICA VIP ---
const analyzeSeller = () => {
    if (!window.location.href.includes('goofish.com')) return;
    const container = document.querySelector('.item-user-info-intro--ZN1A0_8Y');
    if (!container || document.getElementById('seller-status-badge')) return;

    const labels = container.querySelectorAll('.item-user-info-label--NLTMHARN');
    let v = 0, f = 0;
    labels.forEach(l => {
        if (l.innerText.includes('卖出')) v = parseInt(l.innerText.replace(/\D/g, '')) || 0;
        if (l.innerText.includes('好评率')) f = parseInt(l.innerText.replace(/\D/g, '')) || 0;
    });

    let txt = "⚖️ Neutro", col1 = "#2c3e50", col2 = "#1a252f";
    if (v > 10000 && f >= 95) { txt = "✅ Confiável (Vip)"; col1 = "#1b5e20"; col2 = "#1b5e20"; } // Verde Escuro
    else if (f >= 99 && v >= 100) { txt = "✅ Confiável"; col1 = "#27ae60"; col2 = "#1e8449"; } // Verde
    else if (f >= 98 && v >= 50) { txt = "🟡 Mediano"; col1 = "#f39c12"; col2 = "#d68910"; } // Amarelo/Laranja
    else if (f <= 90 || v === 0) { txt = "⚠️ Perigoso"; col1 = "#c0392b"; col2 = "#922b21"; } // Vermelho

    const b = document.createElement('div');
    b.id = 'seller-status-badge';
    b.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <img src="${FOTO_GRUPO_LOCAL}" class="icaro-clickable icaro-logo-main" style="width: 28px; height: 28px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.3);" title="Icaro Helper">
                <a href="${LINK_GITHUB}" target="_blank" class="icaro-clickable" style="display: flex; align-items: center; text-decoration: none;" title="GitHub: IcaroMoreir4">
                    <img src="${ICONE_GITHUB_MINIMAL}" style="width: 28px; height: 28px;">
                </a>
                <a href="${LINK_INSTAGRAM}" target="_blank" class="icaro-clickable" style="display: flex; align-items: center; text-decoration: none;" title="Instagram: @icaro_moreira_">
                    <img src="${ICONE_INSTAGRAM}" style="width: 28px; height: 28px;">
                </a>
            </div>
            <div id="icaro-header-title" style="font-weight: 900; font-size: 16px; color: #fff; line-height: 1.1; margin-left: 10px; flex-grow: 1; text-align: left; letter-spacing: -0.5px;">Icaro Helper</div>
            <div id="btn-minimize" title="Minimizar">_</div>
        </div>
        <div class="icaro-content">
            <div style="font-size: 11px; font-weight: bold; margin-bottom: 1px; color: rgba(255,255,255,0.9);">Vendedor: ${txt}</div>
            <div style="font-size: 10px; opacity: 0.8; color: #eee;">Vendas: ${v} | Nota: ${f}%</div>
        </div>
    `;

    Object.assign(b.style, {
        position: 'fixed', top: '25px', left: '25px', zIndex: '2147483647',
        background: `linear-gradient(160deg, ${col1} 0%, ${col2} 100%)`, color: 'white', padding: '18px 20px', borderRadius: '20px',
        boxShadow: '0 15px 45px rgba(0,0,0,0.4)', fontFamily: '"Inter", "Segoe UI", sans-serif', width: '260px',
        border: '1.5px solid rgba(255,255,255,0.1)', transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', backdropFilter: 'blur(10px)'
    });

    b.classList.add('icaro-minimized');
    document.body.appendChild(b);
    const toggleBadge = () => b.classList.toggle('icaro-minimized');
    document.getElementById('btn-minimize').addEventListener('click', (e) => { e.stopPropagation(); toggleBadge(); });
    b.addEventListener('click', () => { if (b.classList.contains('icaro-minimized')) toggleBadge(); });

    analyzeProduct(b);
    convertPrice(b);
};

// --- 6. MÓDULO CSSBUY ---
const handleCSSBuy = () => {
    if (!window.location.href.includes('cssbuy.com')) return;
    const urlParams = new URLSearchParams(window.location.search);
    const itemID = urlParams.get('item-xianyu') || window.location.href.match(/item-xianyu-(\d+)/)?.[1];

    if (itemID && !document.getElementById('btn-view-xianyu')) {
        const btn = document.createElement('a');
        btn.id = 'btn-view-xianyu';
        btn.href = `https://www.goofish.com/item?id=${itemID}`;
        btn.target = '_blank';
        btn.innerHTML = `Ver na Xianyu`;
        Object.assign(btn.style, {
            position: 'fixed', top: '20px', left: '20px', zIndex: '2147483647',
            backgroundColor: '#ffda00', color: '#000', padding: '12px 20px', borderRadius: '8px', 
            fontWeight: 'bold', textDecoration: 'none', display: 'flex', alignItems: 'center', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)', fontFamily: 'sans-serif'
        });
        document.body.appendChild(btn);
    }
};

// --- 7. EXECUÇÃO ---
const main = () => { 
    injectSilencerStyles(); 
    handleCSSBuy(); 
    analyzeSeller(); 
};
const observer = new MutationObserver(main);
observer.observe(document.documentElement, { childList: true, subtree: true });
setTimeout(main, 1000);