export const DEFAULT_MEDIA_CONFIG = {
  heroSlides: [
    {
      id: 'hero-1',
      label: 'Escorts F15 4x4 — PEB Steel Shed Erection',
      url: '/images/shed-erection-f15.jpg',
    },
    {
      id: 'hero-2',
      label: 'ACE 14XW — Industrial Truss Hoisting',
      url: '/images/ace-14xw-truss.jpg',
    },
    {
      id: 'hero-3',
      label: 'Dual Escorts F15 — Heavy Pipeline Shifting',
      url: '/images/pipeline-dual-f15.jpg',
    },
    {
      id: 'hero-4',
      label: '24/7 Dual-Crane Highway Truck Recovery',
      url: '/images/truck-recovery-upright.jpg',
    },
  ],
  aboutImage: '/images/pipeline-dual-f15.jpg',
  fallbackCraneImage: '/images/escorts-f15-fleet.jpg',
};

const STORAGE_KEYS = {
  MEDIA: 'gk_crane_media_v2',
  CRANES: 'gk_crane_fleet_v2',
  GALLERY: 'gk_crane_gallery_v2',
  SERVICES: 'gk_crane_services_v2',
  CONFIG: 'gk_crane_config_v2',
};

export function loadStoredJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveStoredJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearAllStoredCustomizations() {
  Object.values(STORAGE_KEYS).forEach((k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}

export { STORAGE_KEYS };

export function compressImageFile(file, maxWidth = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, WEBP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(1, img.width));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
