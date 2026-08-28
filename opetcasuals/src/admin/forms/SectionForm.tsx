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
      case 'intro':
        return (
          <div className="space-y-4">
            <InputField label="Full Name" value={formData.fullName || ''} onChange={(val) => handleChange('fullName', val)} placeholder="Arkana Faisal Ridho" required />
            <InputField label="Role / Title" value={formData.role || ''} onChange={(val) => handleChange('role', val)} placeholder="Fullstack Developer" required />
            <TextAreaField label="Description (Bio)" value={formData.description || ''} onChange={(val) => handleChange('description', val)} placeholder="I build digital experiences..." required />
            <InputField label="Resume URL" value={formData.ctaSecondaryLink || ''} onChange={(val) => handleChange('ctaSecondaryLink', val)} placeholder="https://drive.google.com/..." />
            <InputField label="Status Text" value={formData.statusText || ''} onChange={(val) => handleChange('statusText', val)} placeholder="Open to Work" />
          </div>
        );

      case 'projects': {
        const projectsList = Array.isArray(formData) ? formData : [];
        return (
          <ArrayField
            title="Projects List"
            items={projectsList}
            onChange={setFormData}
            emptyItem={{ title: '', category: '', year: '', description: '', linkUrl: '#', githubUrl: '', impact: '', pcImage: '', isMobileImage: false, mobileImages: ['', '', ''], techStack: [] }}
            getItemTitle={(item) => item.title}
            renderItem={(project: any, _idx: number, updateItem: (val: any) => void) => (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField label="Title" value={project.title || ''} onChange={(val) => updateItem({ ...project, title: val })} placeholder="E-Commerce Dashboard" required />
                  <InputField label="Category" value={project.category || ''} onChange={(val) => updateItem({ ...project, category: val })} placeholder="Web Application" required />
                </div>
                <TextAreaField label="Description" value={project.description || ''} onChange={(val) => updateItem({ ...project, description: val })} placeholder="A comprehensive dashboard for managing online stores." required />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField label="Impact Text" value={project.impact || ''} onChange={(val) => updateItem({ ...project, impact: val })} placeholder="2M+ Active Users" />
                  <InputField label="Year (Other Explorations)" hint="Used in Standard Page for projects #4 and beyond. If unset, shows 'Unknown'." value={project.year || ''} onChange={(val) => updateItem({ ...project, year: val })} placeholder="2025" />
                  <InputField label="Link URL (Live Demo)" value={project.linkUrl || ''} onChange={(val) => updateItem({ ...project, linkUrl: val })} placeholder="https://your-site.com" />
                  <InputField label="GitHub URL (Source Code)" value={project.githubUrl || ''} onChange={(val) => updateItem({ ...project, githubUrl: val })} placeholder="https://github.com/your-repo" />
                </div>
                <ArrayField
                  title="Tech Stack (Standard Page)"
                  hint="Only displayed on Standard Page. If empty, the Tech Stack label will be hidden."
                  items={Array.isArray(project.techStack) ? project.techStack : []}
                  onChange={(newTechs) => updateItem({ ...project, techStack: newTechs })}
                  emptyItem={""}
                  getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? item : ''}
                  renderItem={(tech: string, _dIdx: number, updateTech: (val: string) => void) => (
                    <InputField value={tech} onChange={updateTech} placeholder="React" />
                  )}
                />
                <div className="space-y-4">
                  <SelectField 
                    label="Platform Type"
                    value={project.isMobileImage ? 'mobile' : 'pc'}
                    onChange={(val) => {
                      const isMobile = val === 'mobile';
                      const mobileImages = isMobile ? (project.mobileImages?.length === 3 ? project.mobileImages : [project.mobileImages?.[0] || '', project.mobileImages?.[1] || '', project.mobileImages?.[2] || '']) : project.mobileImages;
                      updateItem({ ...project, isMobileImage: isMobile, mobileImages });
                    }}
                    options={[
                      { value: 'pc', label: 'PC Web (1 Landscape Image)' },
                      { value: 'mobile', label: 'Mobile App (Max 3 Portrait Images)' }
                    ]}
                  />
                  <div className="space-y-3">
                    <p className="text-xs text-slate-400">Please enter image URLs. PC requires 1 landscape image. Mobile requires up to 3 portrait images.</p>
                    <ImageUploadField label="PC Image (Landscape)" placeholder="https://domain.com/pc-img.jpg" value={project.pcImage || project.imageUrl || ''} onChange={(val) => {
                      updateItem({ ...project, pcImage: val, imageUrl: val });
                    }} />
                    <ImageUploadField label="Mobile Image 1 (Left/Main)" placeholder="https://domain.com/img1.jpg" value={project.mobileImages?.[0] || ''} onChange={(val) => {
                      const imgs = Array.isArray(project.mobileImages) ? [...project.mobileImages] : ['', '', ''];
                      imgs[0] = val;
                      updateItem({ ...project, mobileImages: imgs });
                    }} />
                    <ImageUploadField label="Mobile Image 2 (Center - Optional)" placeholder="https://domain.com/img2.jpg" value={project.mobileImages?.[1] || ''} onChange={(val) => {
                      const imgs = Array.isArray(project.mobileImages) ? [...project.mobileImages] : ['', '', ''];
                      imgs[1] = val;
                      updateItem({ ...project, mobileImages: imgs });
                    }} />
                    <ImageUploadField label="Mobile Image 3 (Right - Optional)" placeholder="https://domain.com/img3.jpg" value={project.mobileImages?.[2] || ''} onChange={(val) => {
                      const imgs = Array.isArray(project.mobileImages) ? [...project.mobileImages] : ['', '', ''];
                      imgs[2] = val;
                      updateItem({ ...project, mobileImages: imgs });
                    }} />
                  </div>
                </div>
              </div>
            )}
          />
        );
      }

      case 'services': {
        const servicesList = Array.isArray(formData) ? formData : [];
        const skillsData = rootData.skills || {};
        
        const zone1 = Array.isArray(skillsData.zone1) ? skillsData.zone1 : [];
        const zone2 = Array.isArray(skillsData.zone2) ? skillsData.zone2 : [];
        const zone3 = Array.isArray(skillsData.zone3) ? skillsData.zone3 : [];

        const handleSkillsChange = (zoneKey: string, newList: any[]) => {
          onChange({
            ...rootData,
            skills: { ...skillsData, [zoneKey]: newList }
          });
        };

        const handleSkillsTitleChange = (titleKey: string, val: string) => {
          onChange({
            ...rootData,
            skills: { ...skillsData, [titleKey]: val }
          });
        };

        const renderZone = (zoneData: any[], zoneName: string, zoneKey: string, max: number) => {
          const titleKey = `${zoneKey}Title`;
          const currentTitle = skillsData[titleKey] || '';

          return (
            <div className="space-y-4 p-4 border border-slate-800 rounded-xl bg-slate-900/40">
              <InputField
                label={`${zoneName} Title (Standard Page)`}
                value={currentTitle}
                onChange={(val) => handleSkillsTitleChange(titleKey, val)}
                placeholder="Skill Title"
              />
              <ArrayField
                title={`${zoneName} Items`}
                hint={`Only the top ${max} items will be displayed in stylized page.`}
                items={zoneData}
                maxItems={max}
                onChange={(newList: any[]) => handleSkillsChange(zoneKey, newList)}
                emptyItem={{ name: '', icon: '' }}
                getItemTitle={(item) => item.name}
                renderItem={(skill: any, _idx: number, updateItem: (val: any) => void) => (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField label="Name" value={skill.name || ''} onChange={(val) => updateItem({ ...skill, name: val })} placeholder="React" required />
                    <InputField label="Iconify" value={skill.icon || ''} onChange={(val) => updateItem({ ...skill, icon: val })} placeholder="logos:react" required />
                  </div>
                )}
              />
            </div>
          );
        };

        return (
          <div className="space-y-12">
            <div className="space-y-4">
              <ArrayField
                title="Services List"
                items={servicesList}
                onChange={setFormData}
                emptyItem={{ title: '', icon: '', description: '', details: [] }}
                getItemTitle={(item) => item.title}
                renderItem={(service: any, _idx: number, updateItem: (val: any) => void) => (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InputField label="Title" value={service.title || ''} onChange={(val) => updateItem({ ...service, title: val })} placeholder="Fullstack Development" required />
                      <InputField label="Icon (Iconify - Standard Page)" value={service.icon || ''} onChange={(val) => updateItem({ ...service, icon: val })} placeholder="lucide:app-window or mdi:web" />
                    </div>
                    <TextAreaField label="Description" value={service.description || ''} onChange={(val) => updateItem({ ...service, description: val })} rows={2} placeholder="Building scalable web applications from end to end." required />
                    <ArrayField
                      title="List"
                      items={Array.isArray(service.details) ? service.details : []}
                      onChange={(newDetails) => updateItem({ ...service, details: newDetails })}
                      emptyItem={""}
                      getItemTitle={(item) => typeof item === 'string' && item.trim() !== '' ? (item.length > 30 ? item.substring(0, 30) + '...' : item) : ''}
                      renderItem={(detail: string, _dIdx: number, updateDetail: (val: string) => void) => (
                        <InputField 
                          value={detail} 
                          onChange={updateDetail} 
                          placeholder="API Integration" 
                        />
                      )}
                    />
                  </div>
                )}
              />
            </div>
            
            <hr className="border-slate-800" />
            
            <div className="space-y-8">
              {renderZone(zone1, 'Skills: Left (Blue Zone)', 'zone1', 4)}
              {renderZone(zone2, 'Skills: Center (Green Zone)', 'zone2', 5)}
              {renderZone(zone3, 'Skills: Right (Purple Zone)', 'zone3', 4)}
            </div>
          </div>
        );
      }

      case 'about': {
        const eduList = Array.isArray(formData.education) ? formData.education : [];
        const expList = Array.isArray(formData.experience) ? formData.experience : [];
        
        return (
          <div className="space-y-8">
            <div className="space-y-4">
              <ImageUploadField label="Image URL" value={formData.imageUrl || ''} onChange={(val) => handleChange('imageUrl', val)} placeholder="https://drive.google.com/file/d/..." />
              <SelectField 
                label="Image Ratio" 
                value={formData.imageRatio || 'portrait'} 
                onChange={(val) => handleChange('imageRatio', val)} 
                options={[
                  { value: 'portrait', label: 'Portrait (3:4)' },
                  { value: 'landscape', label: 'Landscape (4:3)' },
                  { value: 'square', label: 'Square (1:1)' }
                ]} 
              />
              <TextAreaField label="Description" value={formData.description || ''} onChange={(val) => handleChange('description', val)} rows={4} placeholder="I am a passionate developer..." />
            </div>

            <ArrayField
              title="Education List"
              items={eduList}
              onChange={(newList: any[]) => handleChange('education', newList)}
              emptyItem={{ school: '', details: '' }}
              getItemTitle={(item) => item.school}
              renderItem={(edu: any, _idx: number, updateItem: (val: any) => void) => (
                <div className="space-y-3">
                  <InputField label="School" value={edu.school || ''} onChange={(val) => updateItem({ ...edu, school: val })} placeholder="Stanford University" />
                  <InputField label="Details (Major/Year)" value={edu.details || ''} onChange={(val) => updateItem({ ...edu, details: val })} placeholder="B.S. Computer Science • 2018 - 2022" />
                </div>
              )}
            />

            <ArrayField
              title="Experience List"
              hint='If left empty, the page will show a static "Still writing this chapter..." message.'
              items={expList}
              onChange={(newList: any[]) => handleChange('experience', newList)}
              emptyItem={{ company: '', details: '' }}
              getItemTitle={(item) => item.company}
              renderItem={(exp: any, _idx: number, updateItem: (val: any) => void) => (
                <div className="space-y-3">
                  <InputField label="Company / Role" value={exp.company || ''} onChange={(val) => updateItem({ ...exp, company: val })} placeholder="Google - Software Engineer" />
                  <InputField label="Details (Year/Description)" value={exp.details || ''} onChange={(val) => updateItem({ ...exp, details: val })} placeholder="2022 - Present • Led frontend..." />
                </div>
              )}
            />
          </div>
        );
      }
      
      case 'contact':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-400">These links will be used for the chat buttons on the Contact page.</p>
            <InputField label="Email Address" value={formData?.socialLinks?.email || ''} onChange={(val) => handleChange('socialLinks', { ...formData.socialLinks, email: val })} placeholder="hello@johndoe.com" />
            <InputField label="LinkedIn URL" value={formData?.socialLinks?.linkedin || ''} onChange={(val) => handleChange('socialLinks', { ...formData.socialLinks, linkedin: val })} placeholder="https://linkedin.com/in/johndoe" />
            <InputField label="GitHub URL" value={formData?.socialLinks?.github || ''} onChange={(val) => handleChange('socialLinks', { ...formData.socialLinks, github: val })} placeholder="https://github.com/johndoe" />
            <InputField label="Instagram URL" value={formData?.socialLinks?.instagram || ''} onChange={(val) => handleChange('socialLinks', { ...formData.socialLinks, instagram: val })} placeholder="https://instagram.com/johndoe" />
            <InputField label="WhatsApp Number" value={formData?.socialLinks?.whatsapp || ''} onChange={(val) => handleChange('socialLinks', { ...formData.socialLinks, whatsapp: val })} placeholder="081234567890" hint="Gunakan format lokal diawali dengan 0 (contoh: 0812...)" />
          </div>
        );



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
