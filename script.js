const input = document.getElementById('qrInput');
const generateBtn = document.getElementById('generateBtn');
const cards = Array.from(document.querySelectorAll('.qr-card'));

const variants = {
  classic: {
    dark: '#0f172a',
    light: '#ffffff'
  },
  ocean: {
    dark: '#0c4a6e',
    light: '#ecfeff'
  },
  sunset: {
    dark: '#9a3412',
    light: '#fff7ed'
  }
};

function buildQR(value) {
  const text = value.trim() || 'https://example.com';

  cards.forEach(async (card) => {
    const variant = card.dataset.variant;
    const canvas = card.querySelector('canvas');
    const colors = variants[variant];

    try {
      await QRCode.toCanvas(canvas, text, {
        errorCorrectionLevel: 'H',
        width: 260,
        margin: 1,
        color: {
          dark: colors.dark,
          light: colors.light
        }
      });
    } catch (error) {
      console.error('QR yaratishda xatolik:', error);
    }
  });
}

function wireDownloadButtons() {
  cards.forEach((card) => {
    const button = card.querySelector('.download-btn');
    const canvas = card.querySelector('canvas');
    const variant = card.dataset.variant;

    button.addEventListener('click', () => {
      const link = document.createElement('a');
      const valuePart = (input.value.trim() || 'qr-code')
        .replace(/https?:\/\//g, '')
        .replace(/[^a-z0-9-_]/gi, '_')
        .slice(0, 40);

      link.download = `${valuePart}-${variant}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  });
}

generateBtn.addEventListener('click', () => buildQR(input.value));
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    buildQR(input.value);
  }
});

wireDownloadButtons();
buildQR('https://example.com');
