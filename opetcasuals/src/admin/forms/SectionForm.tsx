import { InputField, TextAreaField, SelectField, ArrayField, ImageUploadField } from '../components/FormFields';
import { CMS_SCHEMA, generateEmptyItemForArray, FieldSchema } from '../schema/cmsSchema';

interface SectionFormProps {
  sectionId: string;
  data: any;
  onChange: (newData: any) => void;
}

export function SectionForm({ sectionId, data, onChange }: SectionFormProps) {
  const rootData = data || {};
  const schema = CMS_SCHEMA.find(s => s.id === sectionId);

  if (!schema) {
    return <p className="text-slate-500">Schema for {sectionId} is not found.</p>;
  }

  const formData = rootData[sectionId] || (schema.type === 'array' ? [] : {});

  const handleObjectChange = (field: string, value: any) => {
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

  const renderField = (field: FieldSchema, value: any, onFieldChange: (val: any) => void) => {
    switch (field.type) {
      case 'string':
        return (
          <InputField 
            key={field.id}
            label={field.label} 
            value={value || ''} 
            onChange={onFieldChange} 
            placeholder={field.placeholder} 
            required={field.required}
            hint={field.hint}
          />
        );
      case 'text':
        return (
          <TextAreaField 
            key={field.id}
            label={field.label} 
            value={value || ''} 
            onChange={onFieldChange} 
            placeholder={field.placeholder} 
            required={field.required}
          />
        );
      case 'boolean':
        return (
          <SelectField 
            key={field.id}
            label={field.label}
            value={value ? 'true' : 'false'}
            onChange={(val) => onFieldChange(val === 'true')}
            options={[
              { value: 'false', label: 'False' },
              { value: 'true', label: 'True' }
            ]}
          />
        );
      case 'select':
        return (
          <SelectField 
            key={field.id}
            label={field.label}
            value={value || ''}
            onChange={onFieldChange}
            options={field.options || []}
          />
        );
      case 'image':
        return (
          <ImageUploadField 
            key={field.id}
            label={field.label} 
            value={value || ''} 
            onChange={onFieldChange} 
            placeholder={field.placeholder} 
          />
        );
      case 'array_string':
        return (
          <ArrayField
            key={field.id}
            title={field.label}
            hint={field.hint}
            items={Array.isArray(value) ? value : []}
            onChange={onFieldChange}
            emptyItem={""}
            getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? item : ''}
            renderItem={(itemValue: string, _dIdx: number, updateItem: (val: string) => void) => (
              <InputField value={itemValue} onChange={updateItem} placeholder={field.placeholder || "Enter value..."} />
            )}
          />
        );
      case 'array_image':
        return (
          <ArrayField
            key={field.id}
            title={field.label}
            hint={field.hint}
            items={Array.isArray(value) ? value : []}
            onChange={onFieldChange}
            emptyItem={""}
            getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? 'Gambar' : ''}
            renderItem={(imgUrl: string, _dIdx: number, updateImg: (val: string) => void) => (
              <ImageUploadField label="URL Gambar" value={imgUrl} onChange={updateImg} placeholder={field.placeholder || "https://..."} />
            )}
          />
        );
      default:
        return null;
    }
  };

  const renderForm = () => {
    if (schema.type === 'object') {
      return (
        <div className="space-y-4">
          {schema.fields.map(field => 
            renderField(field, formData[field.id], (val) => handleObjectChange(field.id, val))
          )}
        </div>
      );
    }

    if (schema.type === 'array') {
      const itemsList = Array.isArray(formData) ? formData : [];
      return (
        <ArrayField
          title={schema.label}
          items={itemsList}
          onChange={setFormData}
          emptyItem={generateEmptyItemForArray(schema)}
          getItemTitle={(item) => item[schema.itemTitleField || 'id'] || 'Item Baru'}
          renderItem={(itemData: any, _idx: number, updateItem: (val: any) => void) => (
            <div className="space-y-4">
              {schema.fields.map(field => 
                renderField(field, itemData[field.id], (val) => updateItem({ ...itemData, [field.id]: val }))
              )}
            </div>
          )}
        />
      );
    }

    return null;
  };

  return (
    <div className="w-full">
      {renderForm()}
    </div>
  );
}
