const FONT = 'Inter, sans-serif';

const roundRect = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
};

const fillRound = (ctx, x, y, w, h, r, color) => {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
};

const setFont = (ctx, weight, size) => {
  ctx.font = `${weight} ${Math.round(size)}px ${FONT}`;
  ctx.textBaseline = 'alphabetic';
};

const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
  const words = text.split(' ');
  let line = '';
  let cursor = y;
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = next;
    }
  });
  if (line) ctx.fillText(line, x, cursor);
  return cursor;
};

const drawSlice = (ctx, image, region, x, y, w, h) => {
  if (!image) {
    fillRound(ctx, x, y, w, h, 18, '#172033');
    return;
  }
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.clip();
  const [sx, sy, sw, sh] = region;
  ctx.drawImage(image, image.width * sx, image.height * sy, image.width * sw, image.height * sh, x, y, w, h);
  ctx.restore();
};

const drawCover = (ctx, image, x, y, w, h, focusX = 0.5, focusY = 0.5) => {
  if (!image) {
    fillRound(ctx, x, y, w, h, 18, '#172033');
    return;
  }
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.clip();
  const scale = Math.max(w / image.width, h / image.height);
  const dw = image.width * scale;
  const dh = image.height * scale;
  ctx.drawImage(image, x + (w - dw) * focusX, y + (h - dh) * focusY, dw, dh);
  ctx.restore();
};

function drawSite(ctx, width, height) {
  const portrait = height > width;
  const pad = Math.round(width * 0.07);
  ctx.fillStyle = '#0B1220';
  ctx.fillRect(0, 0, width, height);

  const headerH = Math.round(height * 0.12);
  ctx.fillStyle = '#10192B';
  ctx.fillRect(0, 0, width, headerH);

  const brandSize = Math.round(width * (portrait ? 0.07 : 0.038));
  const navSize = Math.round(width * (portrait ? 0.05 : 0.028));
  setFont(ctx, 700, brandSize);
  ctx.fillStyle = '#1EB6FF';
  ctx.fillText('AUSAUTH', pad, Math.round(headerH * 0.64));
  setFont(ctx, 500, navSize);
  ctx.fillStyle = '#D4D4D8';
  ctx.fillText('Sitio comercial', width - pad - ctx.measureText('Sitio comercial').width, Math.round(headerH * 0.64));

  const eyebrowSize = Math.round(width * (portrait ? 0.05 : 0.028));
  const titleSize = Math.round(width * (portrait ? 0.072 : 0.048));
  const bodySize = Math.round(width * (portrait ? 0.046 : 0.028));
  let y = headerH + Math.round(height * (portrait ? 0.07 : 0.08));

  setFont(ctx, 600, eyebrowSize);
  ctx.fillStyle = '#1EB6FF';
  y += eyebrowSize;
  ctx.fillText('Presencia comercial', pad, y);

  setFont(ctx, 700, titleSize);
  ctx.fillStyle = '#F4F4F5';
  y += Math.round(titleSize * 1.35);
  y = wrapText(ctx, 'Una web que explica el negocio', pad, y, width - pad * 2, Math.round(titleSize * 1.18));

  setFont(ctx, 400, bodySize);
  ctx.fillStyle = '#C4C4CC';
  y += Math.round(bodySize * 1.7);
  y = wrapText(
    ctx,
    'Servicios, forma de trabajo y un camino claro para consultar.',
    pad,
    y,
    width - pad * 2,
    Math.round(bodySize * 1.35)
  );

  const buttonSize = Math.round(width * (portrait ? 0.048 : 0.026));
  const buttonW = Math.round(width * (portrait ? 0.5 : 0.24));
  const buttonH = Math.round(buttonSize * 2.3);
  y += Math.round(height * 0.035);
  fillRound(ctx, pad, y, buttonW, buttonH, buttonH / 2, '#1EB6FF');
  setFont(ctx, 700, buttonSize);
  ctx.fillStyle = '#041018';
  ctx.fillText('Consultar', pad + Math.round((buttonW - ctx.measureText('Consultar').width) / 2), y + Math.round(buttonH * 0.66));

  const labels = ['Servicios', 'Proceso', 'Contacto'];
  const gap = Math.round(width * 0.025);
  const cardW = Math.round((width - pad * 2 - gap * 2) / 3);
  const cardH = Math.round(height * (portrait ? 0.11 : 0.16));
  const cardY = Math.min(height - pad - cardH, y + buttonH + Math.round(height * 0.045));
  const cardSize = Math.round(width * (portrait ? 0.042 : 0.028));
  labels.forEach((label, index) => {
    const x = pad + index * (cardW + gap);
    fillRound(ctx, x, cardY, cardW, cardH, 22, '#141C2C');
    setFont(ctx, 600, cardSize);
    ctx.fillStyle = '#E4E4E7';
    ctx.fillText(label, x + Math.round((cardW - ctx.measureText(label).width) / 2), cardY + Math.round(cardH * 0.62));
  });
}

function drawStore(ctx, width, height, catalog) {
  const portrait = height > width;
  const pad = Math.round(width * 0.06);
  ctx.fillStyle = '#0C1422';
  ctx.fillRect(0, 0, width, height);

  const titleSize = Math.round(width * (portrait ? 0.078 : 0.046));
  const metaSize = Math.round(width * (portrait ? 0.05 : 0.028));
  setFont(ctx, 700, titleSize);
  ctx.fillStyle = '#F4F4F5';
  let y = Math.round(height * (portrait ? 0.08 : 0.1));
  ctx.fillText('Tienda online', pad, y);

  y += Math.round(metaSize * 1.8);
  setFont(ctx, 600, metaSize);
  ctx.fillStyle = '#1EB6FF';
  ctx.fillText('Catálogo', pad, y);
  ctx.fillStyle = '#C4C4CC';
  ctx.fillText('Carrito', width - pad - ctx.measureText('Carrito').width, y);

  const bannerH = Math.round(height * (portrait ? 0.2 : 0.26));
  const bannerY = y + Math.round(metaSize * 0.8);
  drawCover(ctx, catalog, pad, bannerY, width - pad * 2, bannerH);

  const labels = [
    ['Camperas', [0.0, 0.48, 0.32, 0.46]],
    ['Remeras', [0.36, 0.34, 0.3, 0.4]],
    ['Camisas', [0.34, 0.7, 0.34, 0.28]],
    ['Abrigos', [0.78, 0.58, 0.22, 0.4]],
  ];
  const cols = portrait ? 2 : 4;
  const gap = Math.round(width * 0.025);
  const cardW = Math.round((width - pad * 2 - gap * (cols - 1)) / cols);
  const gridY = bannerY + bannerH + Math.round(height * 0.035);
  const rows = Math.ceil(labels.length / cols);
  const cardH = Math.round((height - gridY - pad - gap * (rows - 1)) / rows);
  const labelSize = Math.round(width * (portrait ? 0.046 : 0.026));
  const detailSize = Math.round(width * (portrait ? 0.038 : 0.022));
  const inset = Math.round(Math.min(cardW, cardH) * 0.06);

  labels.forEach(([label, region], index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = pad + col * (cardW + gap);
    const cardY = gridY + row * (cardH + gap);
    fillRound(ctx, x, cardY, cardW, cardH, 20, '#151D2C');

    const textBlock = Math.round(labelSize + detailSize + labelSize * 0.7);
    const imageH = Math.max(40, cardH - textBlock - inset * 2);
    drawSlice(ctx, catalog, region, x + inset, cardY + inset, cardW - inset * 2, imageH);

    setFont(ctx, 600, labelSize);
    ctx.fillStyle = '#F4F4F5';
    const labelY = cardY + inset + imageH + Math.round(labelSize * 1.15);
    ctx.fillText(label, x + inset, labelY);

    setFont(ctx, 500, detailSize);
    ctx.fillStyle = '#C4C4CC';
    ctx.fillText('Ver detalle', x + inset, labelY + Math.round(detailSize * 1.35));
  });
}

function drawSystem(ctx, width, height) {
  const portrait = height > width;
  ctx.fillStyle = '#0B1220';
  ctx.fillRect(0, 0, width, height);

  if (portrait) {
    const pad = Math.round(width * 0.07);
    const titleSize = Math.round(width * 0.074);
    const itemSize = Math.round(width * 0.058);
    setFont(ctx, 700, titleSize);
    ctx.fillStyle = '#1EB6FF';
    ctx.fillText('Gestión', pad, Math.round(height * 0.09));

    ['Inicio', 'Pedidos', 'Stock', 'Clientes'].forEach((label, index) => {
      const rowH = Math.round(height * 0.075);
      const y = Math.round(height * 0.14) + index * Math.round(rowH * 1.22);
      fillRound(ctx, pad, y, width - pad * 2, rowH, 18, index === 0 ? '#16324A' : '#141C2C');
      setFont(ctx, 600, itemSize);
      ctx.fillStyle = index === 0 ? '#1EB6FF' : '#E4E4E7';
      ctx.fillText(label, pad + 28, y + Math.round(rowH * 0.64));
    });

    const boxY = Math.round(height * 0.58);
    const boxH = Math.round(height * 0.2);
    fillRound(ctx, pad, boxY, width - pad * 2, boxH, 22, '#141C2C');
    const noteSize = Math.round(width * 0.046);
    const bodySize = Math.round(width * 0.05);
    setFont(ctx, 500, noteSize);
    ctx.fillStyle = '#C4C4CC';
    ctx.fillText('Operación', pad + 28, boxY + Math.round(noteSize * 1.8));
    setFont(ctx, 600, bodySize);
    ctx.fillStyle = '#F4F4F5';
    wrapText(ctx, 'Módulos según el proceso real', pad + 28, boxY + Math.round(noteSize * 1.8 + bodySize * 1.6), width - pad * 2 - 56, Math.round(bodySize * 1.25));
    return;
  }

  const side = Math.round(width * 0.24);
  ctx.fillStyle = '#10192B';
  ctx.fillRect(0, 0, side, height);
  const sideTitle = Math.round(width * 0.03);
  const sideItem = Math.round(width * 0.026);
  setFont(ctx, 700, sideTitle);
  ctx.fillStyle = '#1EB6FF';
  ctx.fillText('Gestión', Math.round(width * 0.035), Math.round(height * 0.12));
  ['Inicio', 'Pedidos', 'Stock', 'Clientes'].forEach((label, index) => {
    const y = Math.round(height * 0.24) + index * Math.round(height * 0.12);
    setFont(ctx, 600, sideItem);
    ctx.fillStyle = index === 0 ? '#1EB6FF' : '#D4D4D8';
    ctx.fillText(label, Math.round(width * 0.035), y);
  });

  const pad = side + Math.round(width * 0.04);
  const titleSize = Math.round(width * 0.04);
  setFont(ctx, 700, titleSize);
  ctx.fillStyle = '#F4F4F5';
  ctx.fillText('Sistema de gestión', pad, Math.round(height * 0.14));

  const panelY = Math.round(height * 0.22);
  const panelH = Math.round(height * 0.22);
  fillRound(ctx, pad, panelY, width - pad - Math.round(width * 0.05), panelH, 22, '#141C2C');
  const noteSize = Math.round(width * 0.024);
  const bodySize = Math.round(width * 0.032);
  setFont(ctx, 500, noteSize);
  ctx.fillStyle = '#C4C4CC';
  ctx.fillText('Operación', pad + 28, panelY + Math.round(panelH * 0.38));
  setFont(ctx, 600, bodySize);
  ctx.fillStyle = '#F4F4F5';
  ctx.fillText('Módulos según el proceso real', pad + 28, panelY + Math.round(panelH * 0.68));

  ['Altas', 'Estados', 'Usuarios', 'Reportes'].forEach((label, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const cardW = Math.round((width - pad - width * 0.05 - width * 0.025) / 2);
    const cardH = Math.round(height * 0.18);
    const x = pad + col * (cardW + Math.round(width * 0.025));
    const y = Math.round(height * 0.52) + row * (cardH + Math.round(height * 0.04));
    fillRound(ctx, x, y, cardW, cardH, 20, '#141C2C');
    setFont(ctx, 600, Math.round(width * 0.028));
    ctx.fillStyle = '#E4E4E7';
    ctx.fillText(label, x + 28, y + Math.round(cardH * 0.58));
  });
}

function drawApp(ctx, width, height) {
  const portrait = height > width;
  const pad = Math.round(width * (portrait ? 0.08 : 0.07));
  ctx.fillStyle = '#0C1422';
  ctx.fillRect(0, 0, width, height);

  const titleSize = Math.round(width * (portrait ? 0.09 : 0.068));
  const subSize = Math.round(width * (portrait ? 0.056 : 0.036));
  const rowSize = Math.round(width * (portrait ? 0.058 : 0.038));
  setFont(ctx, 600, titleSize);
  ctx.fillStyle = '#1EB6FF';
  let y = Math.round(height * (portrait ? 0.12 : 0.16));
  ctx.fillText('Aplicación', pad, y);

  setFont(ctx, 400, subSize);
  ctx.fillStyle = '#D4D4D8';
  y += Math.round(subSize * 1.8);
  ctx.fillText('Uso diario', pad, y);

  const rowH = Math.round(height * (portrait ? 0.085 : 0.11));
  y += Math.round(height * 0.05);
  ['Ingresar', 'Ver tarea', 'Confirmar'].forEach((label) => {
    fillRound(ctx, pad, y, width - pad * 2, rowH, 18, '#172033');
    setFont(ctx, 500, rowSize);
    ctx.fillStyle = '#F4F4F5';
    ctx.fillText(label, pad + Math.round(width * 0.04), y + Math.round(rowH * 0.64));
    y += Math.round(rowH * 1.28);
  });

  const buttonH = Math.round(height * (portrait ? 0.07 : 0.1));
  const buttonY = height - pad - buttonH;
  fillRound(ctx, pad, buttonY, width - pad * 2, buttonH, 18, '#1EB6FF');
  setFont(ctx, 600, rowSize);
  ctx.fillStyle = '#041018';
  ctx.fillText('Continuar', pad + Math.round(width * 0.04), buttonY + Math.round(buttonH * 0.64));
}

export function drawJourneyScreen(ctx, width, height, sceneId, market) {
  if (sceneId === 'tienda') drawStore(ctx, width, height, market);
  else if (sceneId === 'sistema') drawSystem(ctx, width, height);
  else if (sceneId === 'aplicacion') drawApp(ctx, width, height);
  else drawSite(ctx, width, height);
}
