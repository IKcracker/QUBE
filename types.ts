export interface Laptop {
  id: number;
  brand: string;
  model: string;
  processor: string;
  ram: string;            // e.g., "8GB"
  storage: string;        // e.g., "512GB SSD"
  gpu: string;            // e.g., "Intel Iris Xe"
  os: string;             // e.g., "Windows 11", "macOS", etc.
  condition: "Grade A" | "Grade B" | "Grade C";
  touchscreen: boolean;
  price: number;          // in USD or your currency
  description: string;
  image: string;          // image URL
}
