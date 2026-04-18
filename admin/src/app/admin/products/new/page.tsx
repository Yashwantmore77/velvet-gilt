import ProductForm from '@/components/ProductForm';

export default function NewProductPage() {
  return (
    <div className="space-y-10 animate-fade-in">
      <div className="space-y-1">
        <h1 className="text-[20px] font-medium text-foreground tracking-tight">Craft New Creation</h1>
        <p className="text-[12px] text-neutral italic">Establish a new artisanal item within the Velvet & Gilt catalog.</p>
      </div>

      <ProductForm />
    </div>
  );
}
