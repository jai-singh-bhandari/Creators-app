export interface ImageValidationResult {
  valid: boolean;
  error?: string;
  dataUrl?: string;
}

const MAX_BYTES = 5 * 1024 * 1024; // 5MB per Figma 3f Upload Error
const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/jpg']);

export function validateAvatarFile(file: File): Promise<ImageValidationResult> {
  return new Promise((resolve) => {
    if (!ALLOWED_TYPES.has(file.type) || file.size > MAX_BYTES) {
      resolve({
        valid: false,
        error: 'This file is too large. Please use a PNG or JPG under 5MB.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const img = new Image();
      img.onload = () => {
        if (img.width < 300 || img.height < 300) {
          resolve({
            valid: false,
            error: 'Please use a PNG or JPG image at least 300 × 300px.',
          });
          return;
        }
        resolve({ valid: true, dataUrl });
      };
      img.onerror = () => {
        resolve({
          valid: false,
          error: 'This file is too large. Please use a PNG or JPG under 5MB.',
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function renderCroppedAvatar(
  imageSrc: string,
  zoom: number,
  offsetX: number,
  offsetY: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 320;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas unavailable'));
        return;
      }

      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max(size / img.width, size / img.height) * zoom;
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (size - drawW) / 2 + offsetX;
      const dy = (size - drawH) / 2 + offsetY;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = imageSrc;
  });
}
