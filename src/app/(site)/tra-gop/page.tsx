import { InstallmentCalculator } from "@/components/installment-calculator";
import { LeadForm } from "@/components/lead-form";
import { getActiveProducts, getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ xe?: string }>;

export default async function InstallmentPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const products = await getActiveProducts();
  const selected = params.xe ? await getProductBySlug(params.xe) : null;
  const bikes = products.map((product) => ({
    slug: product.slug,
    name: product.shortName,
    price: product.price,
  }));

  if (selected && !bikes.find((bike) => bike.slug === selected.slug)) {
    bikes.unshift({ slug: selected.slug, name: selected.shortName, price: selected.price });
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">Trả góp xe máy điện</h1>
      <p className="mt-3 max-w-2xl text-neutral-600">
        Ước tính khoản trả hàng tháng theo giá niêm yết. Kết quả chỉ mang tính tham khảo, không phải cam kết lãi suất chính thức.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <InstallmentCalculator bikes={bikes} />
        <LeadForm
          type="INSTALLMENT"
          productId={selected?.id}
          productName={selected?.name}
          title="Tư vấn hồ sơ trả góp"
          submitLabel="Gửi yêu cầu tư vấn trả góp"
        />
      </div>
    </div>
  );
}
