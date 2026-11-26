import { saveProductAction } from "@/app/admin/(panel)/products/actions";
import { parseJsonArray } from "@/lib/format";

type ProductFormProps = {
  product?: {
    id: string;
    name: string;
    shortName: string;
    slug: string;
    category: string;
    price: number;
    originalPrice: number | null;
    tagline: string | null;
    badge: string | null;
    rangeKm: string | null;
    maxSpeed: string | null;
    battery: string | null;
    trunk: string | null;
    chargingTime: string | null;
    description: string;
    highlights: string;
    status: string;
    isNew: boolean;
    isBestseller: boolean;
    isFeatured: boolean;
    images: Array<{ url: string }>;
    colors: Array<{ hex: string; name?: string; imageUrl?: string | null }>;
  } | null;
};

export function ProductForm({ product }: ProductFormProps) {
  const highlights = parseJsonArray(product?.highlights).join("\n");
  const colors =
    product?.colors
      .map((item) => [item.hex, item.name || "", item.imageUrl || ""].filter(Boolean).join("|"))
      .join("\n") || "";

  return (
    <form action={saveProductAction} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Tên đầy đủ *</span>
          <input name="name" required className="field" defaultValue={product?.name || ""} placeholder="VinFast Evo Grand II" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Tên ngắn</span>
          <input name="shortName" className="field" defaultValue={product?.shortName || ""} placeholder="Evo Grand II" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Slug URL</span>
          <input name="slug" className="field" defaultValue={product?.slug || ""} placeholder="evo-grand-ii" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Phân khúc *</span>
          <select name="category" className="field" defaultValue={product?.category || "pho-thong"}>
            <option value="cao-cap">Cao cấp</option>
            <option value="trung-cap">Trung cấp</option>
            <option value="pho-thong">Phổ thông</option>
            <option value="hoc-sinh">Học sinh</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Giá *</span>
          <input name="price" type="number" required className="field" defaultValue={product?.price || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Giá gốc</span>
          <input name="originalPrice" type="number" className="field" defaultValue={product?.originalPrice || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Tagline</span>
          <input name="tagline" className="field" defaultValue={product?.tagline || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Badge</span>
          <input name="badge" className="field" defaultValue={product?.badge || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Tầm hoạt động</span>
          <input name="rangeKm" className="field" defaultValue={product?.rangeKm || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Tốc độ tối đa</span>
          <input name="maxSpeed" className="field" defaultValue={product?.maxSpeed || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Pin</span>
          <input name="battery" className="field" defaultValue={product?.battery || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Thời gian sạc</span>
          <input name="chargingTime" className="field" defaultValue={product?.chargingTime || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Cốp</span>
          <input name="trunk" className="field" defaultValue={product?.trunk || ""} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Ảnh chính (URL)</span>
          <input name="imageUrl" className="field" defaultValue={product?.images[0]?.url || ""} placeholder="/img/evo.webp" />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Màu sắc (mỗi dòng: hex|tên|ảnh)</span>
        <textarea
          name="colors"
          rows={4}
          className="field font-mono text-sm"
          defaultValue={colors}
          placeholder={"#b71c1c|Đỏ Đen|/img/colors/kinet-red.webp\n#ffffff|Trắng|/img/colors/kinet-white.webp"}
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Mô tả *</span>
        <textarea name="description" required rows={4} className="field" defaultValue={product?.description || ""} />
      </label>

      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Điểm nổi bật (mỗi dòng một ý)</span>
        <textarea name="highlights" rows={4} className="field" defaultValue={highlights} />
      </label>

      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="isNew" defaultChecked={product?.isNew} /> Mới</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="isBestseller" defaultChecked={product?.isBestseller} /> Bán chạy</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="isFeatured" defaultChecked={product?.isFeatured} /> Nổi bật</label>
      </div>

      <label className="block text-sm md:max-w-xs">
        <span className="mb-1.5 block font-medium">Trạng thái</span>
        <select name="status" className="field" defaultValue={product?.status || "ACTIVE"}>
          <option value="ACTIVE">Đang bán</option>
          <option value="HIDDEN">Ẩn</option>
          <option value="DISCONTINUED">Ngừng kinh doanh</option>
        </select>
      </label>

      <button type="submit" className="rounded-xl bg-[#1464f4] px-5 py-3 text-sm font-semibold text-white">
        Lưu sản phẩm
      </button>
    </form>
  );
}
