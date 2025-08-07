// Resume Builder Application Logic
class ResumeBuilder {
    constructor() {
        this.currentStep = 1;
        this.selectedTemplate = null;
        this.formData = {};
        this.resumeHTML = '';
        
        this.init();
    }
    
    init() {
        console.log('Initializing Resume Builder...');
        
        // Check if resume templates are loaded
        if (typeof resumeTemplates === 'undefined') {
            console.error('Resume templates not loaded! Make sure resume-templates.js is included.');
            setTimeout(() => this.init(), 100); // Retry after 100ms
            return;
        }
        
        console.log('Resume templates loaded:', Object.keys(resumeTemplates));
        
        this.setupEventListeners();
        this.loadTheme();
        this.initializeStep1();
        
        console.log('Resume Builder initialized successfully!');
    }
    
    setupEventListeners() {
        // Template selection
        document.getElementById('continueToForm').addEventListener('click', () => {
            if (this.selectedTemplate) {
                this.goToStep(2);
            }
        });
        
        // Form generation
        document.getElementById('generateResume').addEventListener('click', () => {
            this.generateResume();
        });
        
        // Sample data controls
        document.getElementById('fillSampleData').addEventListener('click', () => {
            this.fillSampleData();
        });
        
        document.getElementById('clearFormData').addEventListener('click', () => {
            this.clearFormData();
        });
        
        // Download buttons
        document.getElementById('downloadPDF').addEventListener('click', () => {
            this.downloadPDF();
        });
        
        document.getElementById('printResume').addEventListener('click', () => {
            this.printResume();
        });
        
        document.getElementById('shareResume').addEventListener('click', () => {
            this.shareResume();
        });
        
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
        
        // Form validation
        document.addEventListener('input', (e) => {
            if (e.target.matches('.resume-form input, .resume-form textarea, .resume-form select')) {
                this.validateField(e.target);
                this.updateFormProgress();
            }
        });
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeIcon = document.querySelector('#themeToggle i');
        if (themeIcon) {
            themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        const themeIcon = document.querySelector('#themeToggle i');
        if (themeIcon) {
            themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        
        this.showToast(`Switched to ${newTheme} theme`, 'info');
    }
    
    initializeStep1() {
        console.log('Initializing Step 1');
        
        // Add event listeners to template cards
        document.querySelectorAll('.template-card').forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const templateId = card.dataset.template;
                this.selectTemplate(templateId, card);
            });
        });
        
        // Ensure the continue button starts disabled
        const continueBtn = document.getElementById('continueToForm');
        if (continueBtn) {
            continueBtn.classList.add('disabled');
        }
        
        console.log('Step 1 initialized successfully');
    }
    
    selectTemplate(templateId, cardElement) {
        console.log('Selecting template:', templateId);
        
        // Check if template exists
        if (!resumeTemplates || !resumeTemplates[templateId]) {
            console.error('Template not found:', templateId);
            this.showToast('Template not found', 'error');
            return;
        }
        
        // Remove previous selection
        document.querySelectorAll('.template-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Select new template
        if (cardElement) {
            cardElement.classList.add('selected');
            
            // Add visual feedback animation
            cardElement.style.animation = 'pulse 0.6s ease';
            setTimeout(() => {
                cardElement.style.animation = '';
            }, 600);
        }
        
        // Store the selected template
        this.selectedTemplate = resumeTemplates[templateId];
        
        // Enable continue button
        const continueBtn = document.getElementById('continueToForm');
        if (continueBtn) {
            continueBtn.classList.remove('disabled');
        }
        
        console.log('Template selected:', this.selectedTemplate.name);
        this.showToast(`✓ Selected ${this.selectedTemplate.name}`, 'success');
    }
    
    goToStep(stepNumber) {
        // Hide current step
        document.querySelectorAll('.step-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Show new step
        const newStepContent = document.querySelector(`#${this.getStepId(stepNumber)}`);
        if (newStepContent) {
            newStepContent.classList.add('active');
        }
        
        // Update progress
        this.updateProgressIndicator(stepNumber);
        this.currentStep = stepNumber;
        
        // Initialize step-specific functionality
        if (stepNumber === 2) {
            this.initializeStep2();
        } else if (stepNumber === 3) {
            this.initializeStep3();
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    getStepId(stepNumber) {
        const stepIds = {
            1: 'templateSelection',
            2: 'formFilling',
            3: 'previewDownload'
        };
        return stepIds[stepNumber];
    }
    
    updateProgressIndicator(currentStep) {
        // Update progress bar
        const progressFill = document.getElementById('progressFill');
        const progressPercentage = (currentStep / 3) * 100;
        progressFill.style.width = `${progressPercentage}%`;
        
        // Update step indicators
        document.querySelectorAll('.progress-steps .step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 === currentStep);
        });
    }
    
    initializeStep2() {
        if (!this.selectedTemplate) return;
        
        this.generateForm();
        this.showSelectedTemplatePreview();
        this.updateSampleDataButton();
    }
    
    generateForm() {
        const formContainer = document.getElementById('resumeForm');
        formContainer.innerHTML = '';
        
        this.selectedTemplate.sections.forEach(sectionName => {
            const sectionConfig = resumeFieldConfigs[sectionName];
            if (sectionConfig) {
                const sectionElement = this.createFormSection(sectionConfig, sectionName);
                formContainer.appendChild(sectionElement);
            }
        });
        
        // Add form validation
        this.setupFormValidation();
    }
    
    createFormSection(sectionConfig, sectionName) {
        const section = document.createElement('div');
        section.className = 'form-section';
        section.dataset.section = sectionName;
        
        const header = document.createElement('h3');
        header.innerHTML = `<i class="${sectionConfig.icon}"></i> ${sectionConfig.title}`;
        section.appendChild(header);
        
        if (sectionConfig.dynamic) {
            // Dynamic section (experience, education, etc.)
            const itemsContainer = document.createElement('div');
            itemsContainer.className = 'dynamic-items';
            itemsContainer.id = `${sectionName}Items`;
            
            // Add first item
            const firstItem = this.createDynamicItem(sectionConfig, sectionName, 0);
            itemsContainer.appendChild(firstItem);
            
            // Add "Add More" button
            const addButton = document.createElement('button');
            addButton.type = 'button';
            addButton.className = 'add-item';
            addButton.innerHTML = `<i class="fas fa-plus"></i> Add ${sectionConfig.title.slice(0, -1)}`;
            addButton.addEventListener('click', () => {
                this.addDynamicItem(sectionName);
            });
            
            section.appendChild(itemsContainer);
            section.appendChild(addButton);
        } else {
            // Static section
            sectionConfig.fields.forEach(fieldConfig => {
                const fieldElement = this.createFormField(fieldConfig, sectionName);
                section.appendChild(fieldElement);
            });
        }
        
        return section;
    }
    
    createFormField(fieldConfig, sectionName) {
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'form-group';
        
        // Label
        const label = document.createElement('label');
        label.textContent = fieldConfig.label;
        if (fieldConfig.required) {
            label.innerHTML += ' <span class="required">*</span>';
        }
        fieldGroup.appendChild(label);
        
        // Field
        let field;
        
        switch (fieldConfig.type) {
            case 'textarea':
                field = document.createElement('textarea');
                field.rows = fieldConfig.rows || 3;
                if (fieldConfig.maxLength) {
                    field.maxLength = fieldConfig.maxLength;
                }
                break;
                
            case 'select':
                field = document.createElement('select');
                if (fieldConfig.options) {
                    fieldConfig.options.forEach(option => {
                        const optionElement = document.createElement('option');
                        optionElement.value = option;
                        optionElement.textContent = option;
                        field.appendChild(optionElement);
                    });
                }
                break;
                
            case 'tags':
                field = this.createTagsField(fieldConfig, sectionName);
                break;
                
            case 'list':
                field = this.createListField(fieldConfig, sectionName);
                break;
                
            case 'file':
                field = document.createElement('input');
                field.type = 'file';
                field.accept = fieldConfig.accept || '*/*';
                break;
                
            case 'checkbox':
                field = document.createElement('input');
                field.type = 'checkbox';
                break;
                
            default:
                field = document.createElement('input');
                field.type = fieldConfig.type || 'text';
                if (fieldConfig.min) field.min = fieldConfig.min;
                if (fieldConfig.max) field.max = fieldConfig.max;
        }
        
        field.name = `${sectionName}_${fieldConfig.name}`;
        field.id = field.name;
        field.placeholder = fieldConfig.placeholder || '';
        field.required = fieldConfig.required || false;
        
        // Add validation attributes
        if (fieldConfig.validation) {
            if (fieldConfig.validation.pattern) {
                field.pattern = fieldConfig.validation.pattern.source;
            }
            if (fieldConfig.validation.minLength) {
                field.minLength = fieldConfig.validation.minLength;
            }
        }
        
        fieldGroup.appendChild(field);
        
        // Tips
        if (fieldConfig.tips) {
            const tipsContainer = document.createElement('div');
            tipsContainer.className = 'field-tips';
            tipsContainer.innerHTML = `
                <div class="tips-header">
                    <i class="fas fa-lightbulb"></i> Tips for better results:
                </div>
                <ul>
                    ${fieldConfig.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            `;
            fieldGroup.appendChild(tipsContainer);
        }
        
        return fieldGroup;
    }
    
    createTagsField(fieldConfig, sectionName) {
        const container = document.createElement('div');
        container.className = 'tags-field-container';
        
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = fieldConfig.placeholder;
        input.className = 'tags-input';
        
        const tagsContainer = document.createElement('div');
        tagsContainer.className = 'tags-container';
        
        const hiddenInput = document.createElement('input');
        hiddenInput.type = 'hidden';
        hiddenInput.name = `${sectionName}_${fieldConfig.name}`;
        
        // Suggestions
        if (fieldConfig.suggestions) {
            const suggestionsContainer = document.createElement('div');
            suggestionsContainer.className = 'suggestions-container';
            
            fieldConfig.suggestions.forEach(suggestion => {
                const suggestionTag = document.createElement('span');
                suggestionTag.className = 'suggestion-tag';
                suggestionTag.textContent = suggestion;
                suggestionTag.addEventListener('click', () => {
                    this.addTag(suggestion, tagsContainer, hiddenInput);
                });
                suggestionsContainer.appendChild(suggestionTag);
            });
            
            container.appendChild(suggestionsContainer);
        }
        
        // Handle enter key
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                const value = input.value.trim();
                if (value) {
                    this.addTag(value, tagsContainer, hiddenInput);
                    input.value = '';
                }
            }
        });
        
        container.appendChild(input);
        container.appendChild(tagsContainer);
        container.appendChild(hiddenInput);
        
        return container;
    }
    
    addTag(tagText, tagsContainer, hiddenInput) {
        // Check if tag already exists
        const existingTags = Array.from(tagsContainer.querySelectorAll('.tag')).map(tag => 
            tag.textContent.replace('×', '').trim()
        );
        
        if (existingTags.includes(tagText)) return;
        
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.innerHTML = `
            ${tagText}
            <span class="remove-tag" onclick="this.parentElement.remove(); this.updateHiddenInput();">×</span>
        `;
        
        tagsContainer.appendChild(tag);
        this.updateTagsHiddenInput(tagsContainer, hiddenInput);
    }
    
    updateTagsHiddenInput(tagsContainer, hiddenInput) {
        const tags = Array.from(tagsContainer.querySelectorAll('.tag')).map(tag => 
            tag.textContent.replace('×', '').trim()
        );
        hiddenInput.value = tags.join(',');
    }
    
    createListField(fieldConfig, sectionName) {
        const container = document.createElement('div');
        container.className = 'list-field-container';
        
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'list-items';
        
        // Add first item
        this.addListItem(itemsContainer, fieldConfig.placeholder);
        
        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.className = 'add-list-item';
        addButton.innerHTML = '<i class="fas fa-plus"></i> Add Point';
        addButton.addEventListener('click', () => {
            this.addListItem(itemsContainer, fieldConfig.placeholder);
        });
        
        const hiddenInput = document.createElement('input');
        hiddenInput.type = 'hidden';
        hiddenInput.name = `${sectionName}_${fieldConfig.name}`;
        
        container.appendChild(itemsContainer);
        container.appendChild(addButton);
        container.appendChild(hiddenInput);
        
        return container;
    }
    
    addListItem(container, placeholder) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'list-item';
        
        const textarea = document.createElement('textarea');
        textarea.placeholder = placeholder;
        textarea.rows = 2;
        textarea.addEventListener('input', () => {
            this.updateListHiddenInput(container);
        });
        
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'remove-list-item';
        removeButton.innerHTML = '<i class="fas fa-times"></i>';
        removeButton.addEventListener('click', () => {
            itemDiv.remove();
            this.updateListHiddenInput(container);
        });
        
        itemDiv.appendChild(textarea);
        itemDiv.appendChild(removeButton);
        container.appendChild(itemDiv);
    }
    
    updateListHiddenInput(container) {
        const hiddenInput = container.parentElement.querySelector('input[type="hidden"]');
        const items = Array.from(container.querySelectorAll('textarea'))
            .map(textarea => textarea.value.trim())
            .filter(value => value);
        
        hiddenInput.value = JSON.stringify(items);
    }
    
    createDynamicItem(sectionConfig, sectionName, index) {
        const item = document.createElement('div');
        item.className = `${sectionName}-item dynamic-item`;
        item.dataset.index = index;
        
        // Remove button (only if not the first item)
        if (index > 0) {
            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'remove-item';
            removeButton.innerHTML = '<i class="fas fa-times"></i>';
            removeButton.addEventListener('click', () => {
                item.remove();
                this.updateFormProgress();
            });
            item.appendChild(removeButton);
        }
        
        // Create fields for this item
        if (sectionConfig.fields.length > 2) {
            // Use form row for multiple fields
            const row1 = document.createElement('div');
            row1.className = 'form-row';
            
            sectionConfig.fields.slice(0, 2).forEach(fieldConfig => {
                const fieldElement = this.createFormField(fieldConfig, `${sectionName}_${index}`);
                row1.appendChild(fieldElement);
            });
            
            item.appendChild(row1);
            
            // Remaining fields
            sectionConfig.fields.slice(2).forEach(fieldConfig => {
                const fieldElement = this.createFormField(fieldConfig, `${sectionName}_${index}`);
                item.appendChild(fieldElement);
            });
        } else {
            sectionConfig.fields.forEach(fieldConfig => {
                const fieldElement = this.createFormField(fieldConfig, `${sectionName}_${index}`);
                item.appendChild(fieldElement);
            });
        }
        
        return item;
    }
    
    addDynamicItem(sectionName) {
        const itemsContainer = document.getElementById(`${sectionName}Items`);
        const sectionConfig = resumeFieldConfigs[sectionName];
        const currentItems = itemsContainer.querySelectorAll('.dynamic-item').length;
        
        const newItem = this.createDynamicItem(sectionConfig, sectionName, currentItems);
        itemsContainer.appendChild(newItem);
        
        // Animate in
        newItem.style.animation = 'slideInUp 0.3s ease';
    }
    
    showSelectedTemplatePreview() {
        const previewContainer = document.getElementById('selectedTemplatePreview');
        const template = this.selectedTemplate;
        
        previewContainer.innerHTML = `
            <div class="mini-template-preview ${template.id}-preview">
                <div class="mini-preview-header">
                    <div class="mini-preview-name">${template.name}</div>
                </div>
                <div class="mini-preview-content">
                    <div class="mini-preview-line long"></div>
                    <div class="mini-preview-line medium"></div>
                    <div class="mini-preview-line short"></div>
                </div>
            </div>
        `;
    }
    
    updateSampleDataButton() {
        const sampleDataBtn = document.getElementById('fillSampleData');
        if (sampleDataBtn && this.selectedTemplate) {
            const templateName = this.selectedTemplate.name;
            sampleDataBtn.innerHTML = `
                <i class="fas fa-magic"></i>
                Fill ${templateName} Sample
            `;
        }
    }
    
    setupFormValidation() {
        const form = document.getElementById('resumeForm');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateResume();
        });
    }
    
    validateField(field) {
        const fieldGroup = field.closest('.form-group');
        const errorElement = fieldGroup.querySelector('.field-error');
        
        // Remove existing error
        if (errorElement) {
            errorElement.remove();
        }
        
        let isValid = true;
        let errorMessage = '';
        
        // Required validation
        if (field.required && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Pattern validation
        if (field.pattern && field.value && !new RegExp(field.pattern).test(field.value)) {
            isValid = false;
            errorMessage = 'Please enter a valid format';
        }
        
        // Email validation
        if (field.type === 'email' && field.value && !this.isValidEmail(field.value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
        
        // Display error
        if (!isValid) {
            field.classList.add('error');
            const error = document.createElement('div');
            error.className = 'field-error';
            error.textContent = errorMessage;
            fieldGroup.appendChild(error);
        } else {
            field.classList.remove('error');
        }
        
        return isValid;
    }
    
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    updateFormProgress() {
        const progressItems = document.querySelectorAll('.form-progress .progress-item');
        const sections = document.querySelectorAll('.form-section');
        
        sections.forEach((section, index) => {
            const requiredFields = section.querySelectorAll('input[required], textarea[required], select[required]');
            const filledFields = Array.from(requiredFields).filter(field => field.value.trim());
            
            const progressItem = progressItems[index];
            if (progressItem) {
                const isComplete = filledFields.length === requiredFields.length;
                progressItem.classList.toggle('complete', isComplete);
                
                const checkIcon = progressItem.querySelector('.success');
                if (checkIcon) {
                    checkIcon.classList.toggle('hidden', !isComplete);
                }
            }
        });
    }
    
    fillSampleData() {
        if (!this.selectedTemplate || !window.sampleResumeData) {
            this.showToast('Please select a template first', 'warning');
            return;
        }
        
        const templateId = this.selectedTemplate.id;
        const sampleData = window.sampleResumeData[templateId];
        
        if (!sampleData) {
            this.showToast('No sample data available for this template', 'warning');
            return;
        }
        
        console.log('Filling sample data for template:', templateId);
        
        // Fill form fields
        Object.keys(sampleData).forEach(fieldName => {
            const value = sampleData[fieldName];
            this.setFieldValue(fieldName, value);
        });
        
        // Update form progress
        setTimeout(() => {
            this.updateFormProgress();
        }, 100);
        
        this.showToast('Sample data filled successfully! Feel free to edit as needed.', 'success');
    }
    
    clearFormData() {
        const form = document.getElementById('resumeForm');
        if (!form) return;
        
        // Clear all input fields
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            if (input.type === 'checkbox') {
                input.checked = false;
            } else {
                input.value = '';
            }
            input.classList.remove('error');
        });
        
        // Clear error messages
        const errorMessages = form.querySelectorAll('.field-error');
        errorMessages.forEach(error => error.remove());
        
        // Clear tags containers
        const tagsContainers = form.querySelectorAll('.tags-container');
        tagsContainers.forEach(container => {
            container.innerHTML = '';
        });
        
        // Clear list items (keep first one empty)
        const listContainers = form.querySelectorAll('.list-items');
        listContainers.forEach(container => {
            const firstItem = container.querySelector('.list-item');
            if (firstItem) {
                const textarea = firstItem.querySelector('textarea');
                if (textarea) textarea.value = '';
                
                // Remove other list items
                const otherItems = container.querySelectorAll('.list-item:not(:first-child)');
                otherItems.forEach(item => item.remove());
            }
        });
        
        // Clear hidden inputs
        const hiddenInputs = form.querySelectorAll('input[type="hidden"]');
        hiddenInputs.forEach(input => input.value = '');
        
        // Update form progress
        setTimeout(() => {
            this.updateFormProgress();
        }, 100);
        
        this.showToast('Form cleared successfully', 'info');
    }
    
    setFieldValue(fieldName, value) {
        // Handle regular input fields
        const field = document.getElementById(fieldName) || document.querySelector(`[name="${fieldName}"]`);
        
        if (field) {
            if (field.type === 'checkbox') {
                field.checked = Boolean(value);
            } else {
                field.value = value;
            }
            return;
        }
        
        // Handle tags fields (skills, competencies, etc.)
        if (Array.isArray(value)) {
            const tagsContainer = document.querySelector(`[name="${fieldName}"]`)?.parentElement.querySelector('.tags-container');
            if (tagsContainer) {
                const hiddenInput = document.querySelector(`[name="${fieldName}"]`);
                tagsContainer.innerHTML = '';
                
                value.forEach(tag => {
                    this.addTagToContainer(tag, tagsContainer, hiddenInput);
                });
                
                if (hiddenInput) {
                    hiddenInput.value = value.join(',');
                }
                return;
            }
            
            // Handle list fields (achievements, accomplishments, etc.)
            const listContainer = document.querySelector(`[name="${fieldName}"]`)?.parentElement.querySelector('.list-items');
            if (listContainer) {
                const hiddenInput = document.querySelector(`[name="${fieldName}"]`);
                
                // Clear existing items
                listContainer.innerHTML = '';
                
                // Add new items
                value.forEach((item, index) => {
                    this.addListItemToContainer(item, listContainer);
                });
                
                if (hiddenInput) {
                    hiddenInput.value = JSON.stringify(value);
                }
                return;
            }
        }
        
        // Handle other field types
        console.log(`Could not find field: ${fieldName}`);
    }
    
    addTagToContainer(tagText, tagsContainer, hiddenInput) {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.innerHTML = `
            ${tagText}
            <span class="remove-tag" onclick="this.parentElement.remove(); this.updateHiddenInput();">×</span>
        `;
        
        tagsContainer.appendChild(tag);
    }
    
    addListItemToContainer(itemText, container) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'list-item';
        
        const textarea = document.createElement('textarea');
        textarea.value = itemText;
        textarea.rows = 2;
        textarea.addEventListener('input', () => {
            this.updateListHiddenInput(container);
        });
        
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'remove-list-item';
        removeButton.innerHTML = '<i class="fas fa-times"></i>';
        removeButton.addEventListener('click', () => {
            itemDiv.remove();
            this.updateListHiddenInput(container);
        });
        
        itemDiv.appendChild(textarea);
        itemDiv.appendChild(removeButton);
        container.appendChild(itemDiv);
    }
    
    collectFormData() {
        const formData = {};
        const form = document.getElementById('resumeForm');
        
        // Collect all form inputs
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            if (input.type === 'hidden' && input.value) {
                // Handle JSON data from lists and tags
                try {
                    formData[input.name] = JSON.parse(input.value);
                } catch {
                    formData[input.name] = input.value.split(',').map(item => item.trim()).filter(item => item);
                }
            } else if (input.type === 'checkbox') {
                formData[input.name] = input.checked;
            } else if (input.type === 'file' && input.files[0]) {
                formData[input.name] = input.files[0];
            } else if (input.value) {
                formData[input.name] = input.value;
            }
        });
        
        this.formData = formData;
        return formData;
    }
    
    generateResume() {
        // Show loading
        this.showLoading();
        
        // Collect form data
        const data = this.collectFormData();
        
        // Validate required fields
        if (!this.validateAllFields()) {
            this.hideLoading();
            this.showToast('Please fill in all required fields', 'error');
            return;
        }
        
        // Generate resume HTML
        setTimeout(() => {
            this.resumeHTML = this.buildResumeHTML(data);
            this.hideLoading();
            this.goToStep(3);
            this.showToast('Resume generated successfully!', 'success');
        }, 2000);
    }
    
    validateAllFields() {
        const form = document.getElementById('resumeForm');
        const requiredFields = form.querySelectorAll('input[required], textarea[required], select[required]');
        
        let allValid = true;
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                allValid = false;
            }
        });
        
        return allValid;
    }
    
    buildResumeHTML(data) {
        const template = this.selectedTemplate;
        let html = '';
        
        switch (template.id) {
            case 'classic':
                html = this.buildClassicResume(data);
                break;
            case 'modern':
                html = this.buildModernResume(data);
                break;
            case 'executive':
                html = this.buildExecutiveResume(data);
                break;
            case 'fresher':
                html = this.buildFresherResume(data);
                break;
            default:
                html = this.buildClassicResume(data);
        }
        
        return html;
    }
    
    buildClassicResume(data) {
        return `
            <div class="resume-document classic-resume" style="
                max-width: 8.27in; 
                min-height: 11.69in; 
                margin: 0 auto; 
                background: white; 
                padding: 0.6in; 
                font-family: 'Arial', sans-serif; 
                font-size: 12px;
                line-height: 1.5; 
                color: #333;
                box-sizing: border-box;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            ">
                ${this.buildResumeHeader(data)}
                ${this.buildObjectiveSection(data)}
                ${this.buildExperienceSection(data)}
                ${this.buildEducationSection(data)}
                ${this.buildSkillsSection(data)}
                ${this.buildCertificationsSection(data)}
            </div>
        `;
    }
    
    buildModernResume(data) {
        return `
            <div class="resume-document modern-resume" style="
                max-width: 8.27in; 
                min-height: 11.69in; 
                margin: 0 auto; 
                background: white; 
                display: flex; 
                font-family: 'Arial', sans-serif; 
                font-size: 12px;
                line-height: 1.4; 
                color: #333;
                box-sizing: border-box;
                padding: 0.4in;
                gap: 0.25in;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            ">
                <div class="resume-sidebar" style="
                    width: 30%; 
                    background: #f8f9fa; 
                    padding: 0.4in 0.3in;
                    border-radius: 8px;
                    box-sizing: border-box;
                ">
                    ${this.buildModernPhotoSection(data)}
                    ${this.buildModernContactSection(data)}
                    ${this.buildModernSkillsSection(data)}
                </div>
                <div class="resume-main" style="
                    width: 70%; 
                    padding: 0.4in 0.3in;
                    box-sizing: border-box;
                ">
                    ${this.buildModernHeader(data)}
                    ${this.buildSummarySection(data)}
                    ${this.buildModernExperienceSection(data)}
                    ${this.buildModernEducationSection(data)}
                    ${this.buildModernProjectsSection(data)}
                </div>
            </div>
        `;
    }
    
    buildExecutiveResume(data) {
        return `
            <div class="resume-document executive-resume" style="
                max-width: 8.27in; 
                min-height: 11.69in; 
                margin: 0 auto; 
                background: white; 
                padding: 0.6in; 
                font-family: 'Arial', sans-serif; 
                font-size: 12px;
                line-height: 1.5; 
                color: #333;
                box-sizing: border-box;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            ">
                ${this.buildExecutiveHeader(data)}
                ${this.buildExecutiveSummarySection(data)}
                ${this.buildCoreCompetenciesSection(data)}
                ${this.buildProfessionalExperienceSection(data)}
                ${this.buildEducationSection(data)}
                ${this.buildAchievementsSection(data)}
            </div>
        `;
    }
    
    buildFresherResume(data) {
        return `
            <div class="resume-document fresher-resume" style="
                max-width: 8.27in; 
                min-height: 11.69in; 
                margin: 0 auto; 
                background: white; 
                padding: 0.6in; 
                font-family: 'Arial', sans-serif; 
                font-size: 12px;
                line-height: 1.5; 
                color: #333;
                box-sizing: border-box;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            ">
                ${this.buildResumeHeader(data)}
                ${this.buildObjectiveSection(data)}
                ${this.buildEducationSection(data)}
                ${this.buildProjectsSection(data)}
                ${this.buildSkillsSection(data)}
                ${this.buildInternshipsSection(data)}
                ${this.buildCertificationsSection(data)}
            </div>
        `;
    }
    
    buildResumeHeader(data, includeContact = true) {
        const fullName = data.personalInfo_fullName || 'Your Name';
        const email = data.personalInfo_email || '';
        const phone = data.personalInfo_phone || '';
        const location = data.personalInfo_location || '';
        const linkedin = data.personalInfo_linkedin || '';
        const portfolio = data.personalInfo_portfolio || '';
        
        let contactInfo = '';
        if (includeContact) {
            contactInfo = `
                <div style="text-align: center; margin-bottom: 15px; border-bottom: 1px solid #333; padding-bottom: 8px;">
                    <div style="font-size: 11px; color: #666; line-height: 1.4;">
                        ${email ? `📧 ${email}` : ''}
                        ${phone ? ` | 📱 ${phone}` : ''}
                        ${location ? ` | 📍 ${location}` : ''}
                    </div>
                    ${linkedin ? `<div style="font-size: 10px; color: #666; margin-top: 3px;">LinkedIn: ${linkedin}</div>` : ''}
                    ${portfolio ? `<div style="font-size: 10px; color: #666;">Portfolio: ${portfolio}</div>` : ''}
                </div>
            `;
        }
        
        return `
            <div class="resume-header" style="text-align: center; margin-bottom: 20px;">
                <h1 style="font-size: 22px; font-weight: bold; margin: 0 0 8px 0; color: #2c3e50; text-transform: uppercase; letter-spacing: 1px;">${fullName}</h1>
                ${contactInfo}
            </div>
        `;
    }
    
    buildExecutiveHeader(data) {
        const fullName = data.personalInfo_fullName || 'Your Name';
        const title = this.getJobTitle(data) || data.personalInfo_title || 'Executive Professional';
        const email = data.personalInfo_email || '';
        const phone = data.personalInfo_phone || '';
        const location = data.personalInfo_location || '';
        
        return `
            <div class="executive-header" style="
                background: linear-gradient(135deg, #1a365d, #2d3748); 
                color: white; 
                padding: 25px; 
                margin: -43px -43px 20px -43px; 
                text-align: center;
                border-radius: 8px;
            ">
                <h1 style="font-size: 24px; font-weight: bold; margin: 0 0 5px 0; text-transform: uppercase; letter-spacing: 1px;">${fullName}</h1>
                <h2 style="font-size: 14px; font-weight: normal; margin: 0 0 12px 0; opacity: 0.9; text-transform: capitalize;">${title}</h2>
                <div style="font-size: 11px; opacity: 0.8; line-height: 1.4;">
                    ${email ? `📧 ${email}` : ''}
                    ${phone ? ` | 📱 ${phone}` : ''}
                    ${location ? ` | 📍 ${location}` : ''}
                </div>
            </div>
        `;
    }
    
    buildPhotoSection(data) {
        // This would handle photo if uploaded
        return `
            <div class="photo-section" style="text-align: center; margin-bottom: 30px;">
                <div style="width: 120px; height: 120px; background: #ddd; border-radius: 50%; margin: 0 auto; display: flex; align-items: center; justify-content: center; color: #888;">
                    Photo
                </div>
            </div>
        `;
    }
    
    buildModernPhotoSection(data) {
        const photoFile = data.photo_profilePhoto;
        let photoContent = '';
        
        if (photoFile) {
            // If photo is uploaded, create image element
            const photoURL = URL.createObjectURL(photoFile);
            photoContent = `<img src="${photoURL}" alt="Profile Photo" style="width: 100%; height: 100%; object-fit: cover;">`;
        } else {
            // Default placeholder
            photoContent = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 10px;">
                    <i class="fas fa-user" style="font-size: 24px; margin-bottom: 5px; opacity: 0.5;"></i>
                    <span>Photo</span>
                </div>
            `;
        }
        
        return `
            <div class="photo-section" style="text-align: center; margin-bottom: 20px;">
                <div style="
                    width: 90px; 
                    height: 90px; 
                    background: #e9ecef; 
                    border-radius: 50%; 
                    margin: 0 auto; 
                    border: 3px solid #9333ea;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                ">
                    ${photoContent}
                </div>
            </div>
        `;
    }
    
    buildModernHeader(data) {
        const fullName = data.personalInfo_fullName || 'Your Name';
        const title = this.getJobTitle(data) || 'Professional';
        
        return `
            <div class="modern-header" style="margin-bottom: 20px;">
                <h1 style="
                    font-size: 20px; 
                    font-weight: bold; 
                    margin: 0 0 5px 0; 
                    color: #9333ea;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                ">${fullName}</h1>
                <h2 style="
                    font-size: 14px; 
                    font-weight: normal; 
                    margin: 0; 
                    color: #666;
                    text-transform: capitalize;
                ">${title}</h2>
            </div>
        `;
    }
    
    buildModernContactSection(data) {
        const email = data.personalInfo_email || '';
        const phone = data.personalInfo_phone || '';
        const location = data.personalInfo_location || '';
        const linkedin = data.personalInfo_linkedin || '';
        
        return `
            <div class="contact-section" style="margin-bottom: 20px;">
                <h3 style="
                    font-size: 12px; 
                    font-weight: bold; 
                    margin-bottom: 10px; 
                    color: #9333ea; 
                    border-bottom: 1px solid #9333ea; 
                    padding-bottom: 3px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                ">CONTACT</h3>
                <div style="font-size: 10px; line-height: 1.6;">
                    ${email ? `<div style="margin-bottom: 4px; word-break: break-all;"><span style="color: #9333ea;">✉</span> ${email}</div>` : ''}
                    ${phone ? `<div style="margin-bottom: 4px;"><span style="color: #9333ea;">📱</span> ${phone}</div>` : ''}
                    ${location ? `<div style="margin-bottom: 4px;"><span style="color: #9333ea;">📍</span> ${location}</div>` : ''}
                    ${linkedin ? `<div style="margin-bottom: 4px; word-break: break-all;"><span style="color: #9333ea;">💼</span> LinkedIn</div>` : ''}
                </div>
            </div>
        `;
    }
    
    buildModernSkillsSection(data) {
        const technicalSkills = data.skills_technicalSkills || [];
        const softSkills = data.skills_softSkills || [];
        
        if (technicalSkills.length === 0 && softSkills.length === 0) return '';
        
        return `
            <div class="skills-section" style="margin-bottom: 20px;">
                <h3 style="
                    font-size: 12px; 
                    font-weight: bold; 
                    margin-bottom: 10px; 
                    color: #9333ea; 
                    border-bottom: 1px solid #9333ea; 
                    padding-bottom: 3px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                ">SKILLS</h3>
                ${technicalSkills.length > 0 ? `
                    <div style="margin-bottom: 12px;">
                        <div style="font-size: 10px; font-weight: 600; color: #333; margin-bottom: 5px;">Technical</div>
                        <div>
                            ${technicalSkills.map(skill => `<span style="
                                display: inline-block; 
                                background: #9333ea; 
                                color: white;
                                padding: 2px 6px; 
                                margin: 1px 2px 1px 0; 
                                border-radius: 8px; 
                                font-size: 8px;
                                font-weight: 500;
                            ">${skill}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
                ${softSkills.length > 0 ? `
                    <div>
                        <div style="font-size: 10px; font-weight: 600; color: #333; margin-bottom: 5px;">Soft Skills</div>
                        <div>
                            ${softSkills.map(skill => `<span style="
                                display: inline-block; 
                                background: #f3f4f6; 
                                color: #374151;
                                padding: 2px 6px; 
                                margin: 1px 2px 1px 0; 
                                border-radius: 8px; 
                                font-size: 8px;
                                font-weight: 500;
                                border: 1px solid #d1d5db;
                            ">${skill}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    buildContactSection(data) {
        const email = data.personalInfo_email || '';
        const phone = data.personalInfo_phone || '';
        const location = data.personalInfo_location || '';
        const linkedin = data.personalInfo_linkedin || '';
        
        return `
            <div class="contact-section" style="margin-bottom: 30px;">
                <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 15px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px;">CONTACT</h3>
                <div style="font-size: 14px; line-height: 1.8;">
                    ${email ? `<div>📧 ${email}</div>` : ''}
                    ${phone ? `<div>📱 ${phone}</div>` : ''}
                    ${location ? `<div>📍 ${location}</div>` : ''}
                    ${linkedin ? `<div>💼 LinkedIn</div>` : ''}
                </div>
            </div>
        `;
    }
    
    buildObjectiveSection(data) {
        const objective = data.objective_objective;
        if (!objective) return '';
        
        return `
            <div class="objective-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">CAREER OBJECTIVE</h3>
                <p style="text-align: justify; margin: 0; line-height: 1.4; font-size: 11px;">${objective}</p>
            </div>
        `;
    }
    
    buildSummarySection(data) {
        const summary = data.summary_summary;
        if (!summary) return '';
        
        return `
            <div class="summary-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">PROFESSIONAL SUMMARY</h3>
                <p style="text-align: justify; margin: 0; line-height: 1.4; font-size: 11px;">${summary}</p>
            </div>
        `;
    }
    
    buildExecutiveSummarySection(data) {
        const summary = data.executiveSummary_executiveSummary;
        if (!summary) return '';
        
        return `
            <div class="executive-summary-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #1a365d; border-bottom: 2px solid #3182ce; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">EXECUTIVE SUMMARY</h3>
                <p style="text-align: justify; margin: 0; line-height: 1.4; font-size: 11px;">${summary}</p>
            </div>
        `;
    }
    
    buildExperienceSection(data) {
        // Collect experience data
        const experiences = [];
        let index = 0;
        
        while (data[`experience_${index}_jobTitle`]) {
            experiences.push({
                title: data[`experience_${index}_jobTitle`],
                company: data[`experience_${index}_company`],
                location: data[`experience_${index}_location`],
                startDate: data[`experience_${index}_startDate`],
                endDate: data[`experience_${index}_endDate`] || 'Present',
                isCurrentJob: data[`experience_${index}_isCurrentJob`],
                achievements: data[`experience_${index}_achievements`] || []
            });
            index++;
        }
        
        if (experiences.length === 0) return '';
        
        let html = `
            <div class="experience-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">WORK EXPERIENCE</h3>
        `;
        
        experiences.forEach((exp, idx) => {
            html += `
                <div style="margin-bottom: ${idx === experiences.length - 1 ? '0' : '15px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
                        <div style="flex: 1;">
                            <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333;">${exp.title}</h4>
                            <div style="font-size: 11px; color: #666; font-weight: 600;">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
                        </div>
                        <div style="font-size: 10px; color: #666; text-align: right; flex-shrink: 0; margin-left: 10px;">
                            ${this.formatDate(exp.startDate)} - ${exp.isCurrentJob ? 'Present' : this.formatDate(exp.endDate)}
                        </div>
                    </div>
                    <ul style="margin: 5px 0 0 15px; padding: 0; font-size: 10px; line-height: 1.4;">
                        ${exp.achievements.slice(0, 3).map(achievement => `<li style="margin-bottom: 3px;">${achievement}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildProfessionalExperienceSection(data) {
        // Similar to experience but for executive template
        return this.buildExperienceSection(data).replace('WORK EXPERIENCE', 'PROFESSIONAL EXPERIENCE');
    }
    
    buildEducationSection(data) {
        const educations = [];
        let index = 0;
        
        while (data[`education_${index}_degree`]) {
            educations.push({
                degree: data[`education_${index}_degree`],
                institution: data[`education_${index}_institution`],
                year: data[`education_${index}_year`],
                grade: data[`education_${index}_grade`],
                achievements: data[`education_${index}_achievements`] || []
            });
            index++;
        }
        
        if (educations.length === 0) return '';
        
        let html = `
            <div class="education-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">EDUCATION</h3>
        `;
        
        educations.forEach((edu, idx) => {
            html += `
                <div style="margin-bottom: ${idx === educations.length - 1 ? '0' : '12px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                        <div style="flex: 1;">
                            <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333;">${edu.degree}</h4>
                            <div style="font-size: 11px; color: #666; font-weight: 600;">${edu.institution}</div>
                        </div>
                        <div style="font-size: 10px; color: #666; text-align: right; flex-shrink: 0; margin-left: 10px;">
                            ${edu.year}${edu.grade ? `<br><span style="font-size: 9px;">${edu.grade}</span>` : ''}
                        </div>
                    </div>
                    ${edu.achievements.length > 0 ? `
                        <ul style="margin: 3px 0 0 15px; padding: 0; font-size: 9px; line-height: 1.3;">
                            ${edu.achievements.slice(0, 2).map(achievement => `<li style="margin-bottom: 2px;">${achievement}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildSkillsSection(data) {
        const technicalSkills = data.skills_technicalSkills || [];
        const softSkills = data.skills_softSkills || [];
        
        if (technicalSkills.length === 0 && softSkills.length === 0) return '';
        
        return `
            <div class="skills-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">SKILLS</h3>
                ${technicalSkills.length > 0 ? `
                    <div style="margin-bottom: 10px;">
                        <div style="font-size: 11px; font-weight: 600; color: #333; margin-bottom: 5px;">Technical Skills</div>
                        <div>
                            ${technicalSkills.map(skill => `<span style="display: inline-block; background: #f0f2f5; padding: 2px 6px; margin: 1px 2px 1px 0; border-radius: 3px; font-size: 9px; font-weight: 500;">${skill}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
                ${softSkills.length > 0 ? `
                    <div>
                        <div style="font-size: 11px; font-weight: 600; color: #333; margin-bottom: 5px;">Soft Skills</div>
                        <div>
                            ${softSkills.map(skill => `<span style="display: inline-block; background: #e8f4f8; padding: 2px 6px; margin: 1px 2px 1px 0; border-radius: 3px; font-size: 9px; font-weight: 500;">${skill}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    buildCoreCompetenciesSection(data) {
        const competencies = data.coreCompetencies_competencies || [];
        if (competencies.length === 0) return '';
        
        return `
            <div class="competencies-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #1a365d; border-bottom: 2px solid #3182ce; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">CORE COMPETENCIES</h3>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px;">
                    ${competencies.slice(0, 8).map(comp => `<div style="background: #f7fafc; padding: 4px; border-radius: 3px; text-align: center; font-size: 9px; font-weight: 600; border: 1px solid #e2e8f0;">${comp}</div>`).join('')}
                </div>
            </div>
        `;
    }
    
    buildProjectsSection(data) {
        const projects = [];
        let index = 0;
        
        while (data[`projects_${index}_projectName`]) {
            projects.push({
                name: data[`projects_${index}_projectName`],
                description: data[`projects_${index}_description`],
                technologies: data[`projects_${index}_technologies`] || [],
                duration: data[`projects_${index}_duration`],
                link: data[`projects_${index}_link`]
            });
            index++;
        }
        
        if (projects.length === 0) return '';
        
        let html = `
            <div class="projects-section" style="margin-bottom: 18px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">PROJECTS</h3>
        `;
        
        projects.slice(0, 3).forEach((project, idx) => {
            html += `
                <div style="margin-bottom: ${idx === Math.min(projects.length - 1, 2) ? '0' : '12px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                        <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333; flex: 1;">${project.name}</h4>
                        ${project.duration ? `<div style="font-size: 10px; color: #666; flex-shrink: 0; margin-left: 10px;">${project.duration}</div>` : ''}
                    </div>
                    <p style="margin: 3px 0; line-height: 1.4; text-align: justify; font-size: 10px;">${project.description}</p>
                    ${project.technologies.length > 0 ? `
                        <div style="margin-top: 5px;">
                            ${project.technologies.slice(0, 8).map(tech => `<span style="display: inline-block; background: #f0f2f5; padding: 1px 4px; margin: 1px 2px 1px 0; border-radius: 3px; font-size: 8px; border: 1px solid #d1d5db;">${tech}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildInternshipsSection(data) {
        const internships = [];
        let index = 0;
        
        while (data[`internships_${index}_position`]) {
            internships.push({
                position: data[`internships_${index}_position`],
                company: data[`internships_${index}_company`],
                duration: data[`internships_${index}_duration`],
                keyLearnings: data[`internships_${index}_keyLearnings`] || []
            });
            index++;
        }
        
        if (internships.length === 0) return '';
        
        let html = `
            <div class="internships-section" style="margin-bottom: 30px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">INTERNSHIPS</h3>
        `;
        
        internships.forEach(internship => {
            html += `
                <div style="margin-bottom: 20px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
                        <div>
                            <h4 style="font-size: 16px; font-weight: bold; margin: 0; color: #333;">${internship.position}</h4>
                            <div style="font-size: 14px; color: #666; font-weight: 600;">${internship.company}</div>
                        </div>
                        <div style="font-size: 14px; color: #666;">${internship.duration}</div>
                    </div>
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        ${internship.keyLearnings.map(learning => `<li style="margin-bottom: 3px; line-height: 1.6;">${learning}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildCertificationsSection(data) {
        const certifications = [];
        let index = 0;
        
        while (data[`certifications_${index}_certificationName`]) {
            certifications.push({
                name: data[`certifications_${index}_certificationName`],
                organization: data[`certifications_${index}_issuingOrganization`],
                issueDate: data[`certifications_${index}_issueDate`],
                expiryDate: data[`certifications_${index}_expiryDate`],
                credentialId: data[`certifications_${index}_credentialId`]
            });
            index++;
        }
        
        if (certifications.length === 0) return '';
        
        let html = `
            <div class="certifications-section" style="margin-bottom: 30px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">CERTIFICATIONS</h3>
        `;
        
        certifications.forEach(cert => {
            html += `
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                            <h4 style="font-size: 16px; font-weight: bold; margin: 0; color: #333;">${cert.name}</h4>
                            <div style="font-size: 14px; color: #666; font-weight: 600;">${cert.organization}</div>
                            ${cert.credentialId ? `<div style="font-size: 12px; color: #888;">ID: ${cert.credentialId}</div>` : ''}
                        </div>
                        <div style="font-size: 14px; color: #666; text-align: right;">
                            ${this.formatDate(cert.issueDate)}${cert.expiryDate ? ` - ${this.formatDate(cert.expiryDate)}` : ''}
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildAchievementsSection(data) {
        const achievements = data.achievements_achievements || [];
        if (achievements.length === 0) return '';
        
        return `
            <div class="achievements-section" style="margin-bottom: 30px;">
                <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #1a365d; border-bottom: 2px solid #3182ce; padding-bottom: 3px; text-transform: uppercase; letter-spacing: 0.5px;">KEY ACHIEVEMENTS</h3>
                <ul style="margin: 0; padding-left: 20px;">
                    ${achievements.map(achievement => `<li style="margin-bottom: 8px; line-height: 1.7;">${achievement}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    buildModernExperienceSection(data) {
        // Collect experience data
        const experiences = [];
        let index = 0;
        
        while (data[`experience_${index}_jobTitle`]) {
            experiences.push({
                title: data[`experience_${index}_jobTitle`],
                company: data[`experience_${index}_company`],
                location: data[`experience_${index}_location`],
                startDate: data[`experience_${index}_startDate`],
                endDate: data[`experience_${index}_endDate`] || 'Present',
                isCurrentJob: data[`experience_${index}_isCurrentJob`],
                achievements: data[`experience_${index}_achievements`] || []
            });
            index++;
        }
        
        if (experiences.length === 0) return '';
        
        let html = `
            <div class="experience-section" style="margin-bottom: 20px;">
                <h3 style="
                    font-size: 14px; 
                    font-weight: bold; 
                    margin-bottom: 12px; 
                    color: #9333ea; 
                    border-bottom: 2px solid #9333ea; 
                    padding-bottom: 3px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                ">EXPERIENCE</h3>
        `;
        
        experiences.forEach((exp, idx) => {
            html += `
                <div style="margin-bottom: ${idx === experiences.length - 1 ? '0' : '15px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
                        <div style="flex: 1;">
                            <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333;">${exp.title}</h4>
                            <div style="font-size: 11px; color: #666; font-weight: 600;">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
                        </div>
                        <div style="font-size: 10px; color: #666; text-align: right; flex-shrink: 0; margin-left: 10px;">
                            ${this.formatDate(exp.startDate)} - ${exp.isCurrentJob ? 'Present' : this.formatDate(exp.endDate)}
                        </div>
                    </div>
                    <ul style="margin: 5px 0 0 15px; padding: 0; font-size: 10px; line-height: 1.4;">
                        ${exp.achievements.slice(0, 3).map(achievement => `<li style="margin-bottom: 3px;">${achievement}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildModernEducationSection(data) {
        const educations = [];
        let index = 0;
        
        while (data[`education_${index}_degree`]) {
            educations.push({
                degree: data[`education_${index}_degree`],
                institution: data[`education_${index}_institution`],
                year: data[`education_${index}_year`],
                grade: data[`education_${index}_grade`],
                achievements: data[`education_${index}_achievements`] || []
            });
            index++;
        }
        
        if (educations.length === 0) return '';
        
        let html = `
            <div class="education-section" style="margin-bottom: 20px;">
                <h3 style="
                    font-size: 14px; 
                    font-weight: bold; 
                    margin-bottom: 12px; 
                    color: #9333ea; 
                    border-bottom: 2px solid #9333ea; 
                    padding-bottom: 3px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                ">EDUCATION</h3>
        `;
        
        educations.forEach((edu, idx) => {
            html += `
                <div style="margin-bottom: ${idx === educations.length - 1 ? '0' : '12px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                        <div style="flex: 1;">
                            <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333;">${edu.degree}</h4>
                            <div style="font-size: 11px; color: #666; font-weight: 600;">${edu.institution}</div>
                        </div>
                        <div style="font-size: 10px; color: #666; text-align: right; flex-shrink: 0; margin-left: 10px;">
                            ${edu.year}${edu.grade ? `<br><span style="font-size: 9px;">${edu.grade}</span>` : ''}
                        </div>
                    </div>
                    ${edu.achievements.length > 0 ? `
                        <ul style="margin: 3px 0 0 15px; padding: 0; font-size: 9px; line-height: 1.3;">
                            ${edu.achievements.slice(0, 2).map(achievement => `<li style="margin-bottom: 2px;">${achievement}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    buildModernProjectsSection(data) {
        const projects = [];
        let index = 0;
        
        while (data[`projects_${index}_projectName`]) {
            projects.push({
                name: data[`projects_${index}_projectName`],
                description: data[`projects_${index}_description`],
                technologies: data[`projects_${index}_technologies`] || [],
                duration: data[`projects_${index}_duration`],
                link: data[`projects_${index}_link`]
            });
            index++;
        }
        
        if (projects.length === 0) return '';
        
        let html = `
            <div class="projects-section" style="margin-bottom: 20px;">
                <h3 style="
                    font-size: 14px; 
                    font-weight: bold; 
                    margin-bottom: 12px; 
                    color: #9333ea; 
                    border-bottom: 2px solid #9333ea; 
                    padding-bottom: 3px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                ">PROJECTS</h3>
        `;
        
        projects.slice(0, 2).forEach((project, idx) => {
            html += `
                <div style="margin-bottom: ${idx === Math.min(projects.length - 1, 1) ? '0' : '12px'};">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                        <h4 style="font-size: 12px; font-weight: bold; margin: 0; color: #333; flex: 1;">${project.name}</h4>
                        ${project.duration ? `<div style="font-size: 10px; color: #666; flex-shrink: 0; margin-left: 10px;">${project.duration}</div>` : ''}
                    </div>
                    <p style="margin: 3px 0; font-size: 10px; line-height: 1.4; text-align: justify;">${project.description}</p>
                    ${project.technologies.length > 0 ? `
                        <div style="margin-top: 5px;">
                            ${project.technologies.slice(0, 6).map(tech => `<span style="
                                display: inline-block; 
                                background: #f3f4f6; 
                                color: #374151;
                                padding: 1px 4px; 
                                margin: 1px 2px 1px 0; 
                                border-radius: 3px; 
                                font-size: 8px;
                                border: 1px solid #d1d5db;
                            ">${tech}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    getJobTitle(data) {
        // Try to get job title from experience
        if (data.experience_0_jobTitle) {
            return data.experience_0_jobTitle;
        }
        // Or from any other title field
        return null;
    }
    
    formatDate(dateString) {
        if (!dateString) return '';
        
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short' 
            });
        } catch {
            return dateString;
        }
    }
    
    initializeStep3() {
        const previewContainer = document.getElementById('resumePreview');
        previewContainer.innerHTML = this.resumeHTML;
    }
    
    downloadPDF() {
        const element = document.getElementById('resumePreview');
        
        // Create a clean version for PDF with proper margins
        const cleanElement = element.cloneNode(true);
        cleanElement.style.margin = '0';
        cleanElement.style.padding = '0';
        
        // Adjust the resume document for PDF
        const resumeDoc = cleanElement.querySelector('.resume-document');
        if (resumeDoc) {
            resumeDoc.style.margin = '0';
            resumeDoc.style.padding = '0.4in';
            resumeDoc.style.boxSizing = 'border-box';
            resumeDoc.style.width = '8.27in';
            resumeDoc.style.minHeight = '11.69in';
            resumeDoc.style.maxWidth = 'none';
        }
        
        // Temporarily add to document
        cleanElement.style.position = 'absolute';
        cleanElement.style.left = '-9999px';
        cleanElement.style.top = '0';
        document.body.appendChild(cleanElement);
        
        const opt = {
            margin: [0.2, 0.2, 0.2, 0.2],
            filename: `${this.formData.personalInfo_fullName || 'Resume'}_Resume.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2, 
                useCORS: true,
                allowTaint: true,
                width: 595, // A4 width in pixels at 72 DPI
                height: 842  // A4 height in pixels at 72 DPI
            },
            jsPDF: { 
                unit: 'in', 
                format: 'a4', 
                orientation: 'portrait',
                compress: true
            }
        };
        
        this.showLoading();
        
        html2pdf().set(opt).from(cleanElement).save().then(() => {
            document.body.removeChild(cleanElement);
            this.hideLoading();
            this.showToast('Resume downloaded successfully!', 'success');
        }).catch((error) => {
            document.body.removeChild(cleanElement);
            this.hideLoading();
            console.error('PDF generation error:', error);
            this.showToast('Download failed. Please try again.', 'error');
        });
    }
    
    printResume() {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Resume - ${this.formData.personalInfo_fullName || 'Resume'}</title>
                    <style>
                        * { box-sizing: border-box; }
                        body { 
                            margin: 0; 
                            padding: 0; 
                            font-family: Arial, sans-serif; 
                            background: white;
                        }
                        .resume-document {
                            margin: 0 !important;
                            padding: 0.4in !important;
                            width: 8.27in !important;
                            min-height: 11.69in !important;
                            max-width: none !important;
                            box-sizing: border-box !important;
                        }
                        @media print { 
                            body { 
                                margin: 0; 
                                padding: 0; 
                                -webkit-print-color-adjust: exact;
                                color-adjust: exact;
                            }
                            @page {
                                size: A4;
                                margin: 0.2in;
                            }
                            .resume-document {
                                padding: 0.3in !important;
                                page-break-inside: avoid;
                            }
                        }
                    </style>
                </head>
                <body>
                    ${this.resumeHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        
        // Wait for content to load before printing
        setTimeout(() => {
            printWindow.print();
        }, 500);
    }
    
    shareResume() {
        if (navigator.share) {
            navigator.share({
                title: `${this.formData.personalInfo_fullName || 'Professional'} Resume`,
                text: 'Check out my professional resume created with Resume Builder',
                url: window.location.href
            });
        } else {
            // Fallback: copy link to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                this.showToast('Link copied to clipboard!', 'success');
            });
        }
    }
    
    createNewResume() {
        if (confirm('Are you sure you want to create a new resume? All current progress will be lost.')) {
            this.currentStep = 1;
            this.selectedTemplate = null;
            this.formData = {};
            this.resumeHTML = '';
            
            document.querySelectorAll('.template-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            document.getElementById('continueToForm').classList.add('disabled');
            
            this.goToStep(1);
            this.showToast('Ready to create a new resume!', 'info');
        }
    }
    
    showLoading() {
        document.getElementById('loadingOverlay').classList.remove('hidden');
    }
    
    hideLoading() {
        document.getElementById('loadingOverlay').classList.add('hidden');
    }
    
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        
        // Set toast type styling
        toast.className = `toast show ${type}`;
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize resume builder when DOM is loaded and store instance globally
document.addEventListener('DOMContentLoaded', () => {
    window.resumeBuilderInstance = new ResumeBuilder();
});

// Keep global function as backup (not used anymore, but kept for compatibility)
window.selectTemplate = function(templateId) {
    console.log('Global selectTemplate called (fallback):', templateId);
    if (window.resumeBuilderInstance) {
        const card = document.querySelector(`[data-template="${templateId}"]`);
        window.resumeBuilderInstance.selectTemplate(templateId, card);
    }
};

window.goToStep = function(stepNumber) {
    if (window.resumeBuilderInstance) {
        window.resumeBuilderInstance.goToStep(stepNumber);
    }
};

window.createNewResume = function() {
    if (window.resumeBuilderInstance) {
        window.resumeBuilderInstance.createNewResume();
    }
}; 