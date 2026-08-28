import { InputField, TextAreaField, SelectField, ArrayField, ImageUploadField } from '../components/FormFields';

interface SectionFormProps {
  sectionId: string;
  data: any;
  onChange: (newData: any) => void;
}

export function SectionForm({ sectionId, data, onChange }: SectionFormProps) {
  const rootData = data || {};
  const formData = rootData[sectionId] || (sectionId === 'projects' || sectionId === 'services' ? [] : {});

  const handleChange = (field: string, value: any) => {
    onChange({
      ...rootData,
      [sectionId]: { ...formData, [field]: value }
    });
  };

  const setFormData = (newData: any) => {
    onChange({
      ...rootData,
      [sectionId]: newData
    });
  };

  const renderForm = () => {
    switch (sectionId) {
      case 'products': {
        const productsList = Array.isArray(formData) ? formData : [];
        return (
          <ArrayField
            title="Daftar Produk Sepatu"
            items={productsList}
            onChange={setFormData}
            emptyItem={{ id: '', name: '', images: [], isSoldOut: false, size: '', plus: [], minus: [], shopeeLink: '', whatsapp: '' }}
            getItemTitle={(item) => item.name || 'Produk Baru'}
            renderItem={(product: any, _idx: number, updateItem: (val: any) => void) => (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField label="Nama Sepatu" value={product.name || ''} onChange={(val) => updateItem({ ...product, name: val })} placeholder="Nike Air Force 1" required />
                  <InputField label="Ukuran (Size)" value={product.size || ''} onChange={(val) => updateItem({ ...product, size: val })} placeholder="42" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <SelectField 
                    label="Status Penjualan"
                    value={product.isSoldOut ? 'true' : 'false'}
                    onChange={(val) => updateItem({ ...product, isSoldOut: val === 'true' })}
                    options={[
                      { value: 'false', label: 'Tersedia' },
                      { value: 'true', label: 'Terjual (Sold Out)' }
                    ]}
                  />
                  <InputField label="Link Shopee (Opsional)" value={product.shopeeLink || ''} onChange={(val) => updateItem({ ...product, shopeeLink: val })} placeholder="https://shopee.co.id/..." />
                </div>

                <InputField label="Nomor WhatsApp (Opsional)" value={product.whatsapp || ''} onChange={(val) => updateItem({ ...product, whatsapp: val })} placeholder="6281234..." hint="Kosongkan jika menggunakan nomor WA toko bawaan" />

                <ArrayField
                  title="Kelebihan (Plus / Kondisi Baik)"
                  items={Array.isArray(product.plus) ? product.plus : []}
                  onChange={(newPlus) => updateItem({ ...product, plus: newPlus })}
                  emptyItem={""}
                  getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? item : ''}
                  renderItem={(plus: string, _dIdx: number, updatePlus: (val: string) => void) => (
                    <InputField value={plus} onChange={updatePlus} placeholder="Original Box" />
                  )}
                />

                <ArrayField
                  title="Kekurangan (Minus / Defect)"
                  items={Array.isArray(product.minus) ? product.minus : []}
                  onChange={(newMinus) => updateItem({ ...product, minus: newMinus })}
                  emptyItem={""}
                  getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? item : ''}
                  renderItem={(minus: string, _dIdx: number, updateMinus: (val: string) => void) => (
                    <InputField value={minus} onChange={updateMinus} placeholder="No Box" />
                  )}
                />

                <ArrayField
                  title="Gambar Produk"
                  items={Array.isArray(product.images) ? product.images : []}
                  onChange={(newImgs) => updateItem({ ...product, images: newImgs })}
                  emptyItem={""}
                  getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? 'Gambar' : ''}
                  renderItem={(imgUrl: string, _dIdx: number, updateImg: (val: string) => void) => (
                    <ImageUploadField label="URL Gambar" value={imgUrl} onChange={updateImg} placeholder="https://..." />
                  )}
                />
              </div>
            )}
          />
        );
      }

      default:
        return <p className="text-slate-500">Form for {sectionId} is not available.</p>;
    }
  };

  return (
    <div className="w-full">
      {renderForm()}
    </div>
  );
}
