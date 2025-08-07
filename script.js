// Email Templates Database
const emailTemplates = {
    meeting: [
        {
            id: 'meeting-request',
            name: 'Meeting Request',
            description: 'Request a meeting with colleagues or clients',
            fields: ['meetingPurpose', 'preferredDate', 'duration', 'location'],
            subject: 'Meeting Request: {meetingPurpose}',
            template: {
                formal: `Dear {recipientName},

I hope this email finds you well. I would like to schedule a meeting with you to discuss {meetingPurpose}.

Meeting Details:
• Purpose: {meetingPurpose}
• Preferred Date: {preferredDate}
• Duration: {duration}
• Location: {location}

Please let me know if this time works for you, or suggest an alternative that better fits your schedule.

Thank you for your time and consideration.`,
                professional: `Hi {recipientName},

I hope you're doing well. I'd like to set up a meeting to discuss {meetingPurpose}.

Here are the proposed details:
• Date: {preferredDate}
• Duration: {duration}
• Location: {location}

Please let me know if this works for you or if you'd prefer a different time.`,
                friendly: `Hello {recipientName},

Hope you're having a great day! I was wondering if we could schedule some time to discuss {meetingPurpose}.

I'm thinking:
• {preferredDate}
• About {duration}
• {location}

Does this work for you? Let me know what suits your schedule best.`
            }
        },
        {
            id: 'meeting-followup',
            name: 'Meeting Follow-up',
            description: 'Follow up after a meeting with action items',
            fields: ['meetingDate', 'keyPoints', 'actionItems', 'nextSteps'],
            subject: 'Follow-up: Meeting on {meetingDate}',
            template: {
                formal: `Dear {recipientName},

Thank you for taking the time to meet with me on {meetingDate}. I wanted to follow up on our discussion and outline the key points and next steps.

Key Points Discussed:
{keyPoints}

Action Items:
{actionItems}

Next Steps:
{nextSteps}

Please feel free to reach out if you have any questions or if I missed anything from our conversation.`,
                professional: `Hi {recipientName},

Thanks for the productive meeting on {meetingDate}. Here's a quick summary of what we discussed:

Key Points:
{keyPoints}

Action Items:
{actionItems}

Next Steps:
{nextSteps}

Let me know if I missed anything or if you have questions.

Thanks,
{senderName}`,
                friendly: `Hi {recipientName},

Great meeting yesterday on {meetingDate}! Here's what we covered:

Main points:
{keyPoints}

Things to do:
{actionItems}

What's next:
{nextSteps}

Let me know if this looks right to you.

Best,
{senderName}`
            }
        }
    ],
    followup: [
        {
            id: 'general-followup',
            name: 'General Follow-up',
            description: 'Follow up on previous communication',
            fields: ['previousTopic', 'timeFrame', 'specificRequest'],
            subject: 'Following up on {previousTopic}',
            template: {
                formal: `Dear {recipientName},

I hope this email finds you well. I am writing to follow up on our previous discussion regarding {previousTopic}.

It has been {timeFrame} since our last communication, and I wanted to check on the status and see if there have been any developments.

{specificRequest}

I would appreciate any updates you might have and look forward to hearing from you.

Thank you for your time and attention.

Best regards,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

I wanted to follow up on {previousTopic} that we discussed {timeFrame} ago.

{specificRequest}

Could you provide an update when you have a chance?

Thanks,
{senderName}`,
                friendly: `Hello {recipientName},

Hope you're doing well! I wanted to check in about {previousTopic} from {timeFrame} ago.

{specificRequest}

Just let me know when you get a chance.

Best,
{senderName}`
            }
        },
        {
            id: 'proposal-followup',
            name: 'Proposal Follow-up',
            description: 'Follow up on a submitted proposal',
            fields: ['proposalTitle', 'submissionDate', 'decisionTimeframe'],
            subject: 'Follow-up: {proposalTitle} Proposal',
            template: {
                formal: `Dear {recipientName},

I hope this message finds you well. I am writing to follow up on the {proposalTitle} proposal that I submitted on {submissionDate}.

I understand that you may need time to review the proposal thoroughly, and I don't want to rush your decision-making process. However, I wanted to check if you need any additional information or clarification regarding the proposal.

If you have an estimated timeframe for when a decision might be made, I would greatly appreciate that information for planning purposes.

Thank you for considering my proposal, and I look forward to hearing from you.

Best regards,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

I wanted to follow up on the {proposalTitle} proposal I submitted on {submissionDate}.

Do you need any additional information, or is there an estimated timeline for a decision?

Thanks for your consideration.

Best regards,
{senderName}`,
                friendly: `Hi {recipientName},

Hope you're doing well! I wanted to check in on the {proposalTitle} proposal I sent over on {submissionDate}.

No rush at all - just wondering if you need anything else from me or if there's a rough timeline for next steps.

Thanks!
{senderName}`
            }
        }
    ],
    apology: [
        {
            id: 'delay-apology',
            name: 'Delay Apology',
            description: 'Apologize for delays in delivery or response',
            fields: ['delayedItem', 'reason', 'newTimeline', 'compensation'],
            subject: 'Apology for Delay: {delayedItem}',
            template: {
                formal: `Dear {recipientName},

I sincerely apologize for the delay in {delayedItem}. I take full responsibility for this oversight and understand the inconvenience this may have caused.

The delay was due to {reason}, which was unexpected and beyond my initial planning.

I am now working diligently to complete this as soon as possible. The new expected timeline is {newTimeline}.

To make up for this delay, {compensation}.

I value our professional relationship and will take steps to ensure this does not happen again in the future.

Thank you for your patience and understanding.

Sincerely,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

I apologize for the delay with {delayedItem}. This was due to {reason}.

The new timeline is {newTimeline}, and {compensation}.

Thanks for your patience.

Best regards,
{senderName}`,
                friendly: `Hi {recipientName},

So sorry for the delay with {delayedItem}! {reason}

I'm now targeting {newTimeline}, and {compensation}.

Thanks for being understanding!

{senderName}`
            }
        },
        {
            id: 'mistake-apology',
            name: 'Mistake Apology',
            description: 'Apologize for an error or mistake',
            fields: ['mistake', 'impact', 'correctionPlan', 'prevention'],
            subject: 'Apology and Correction for {mistake}',
            template: {
                formal: `Dear {recipientName},

I am writing to sincerely apologize for the error regarding {mistake}. I take full responsibility for this mistake and understand the impact it may have had: {impact}.

To correct this issue, I am implementing the following plan:
{correctionPlan}

To prevent similar issues in the future, I will:
{prevention}

I deeply regret any inconvenience this has caused and appreciate your patience as I work to resolve this matter promptly.

Please don't hesitate to contact me if you have any concerns or require additional information.

Sincerely,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

I want to apologize for the error with {mistake}. I realize this {impact}.

Here's my plan to fix it:
{correctionPlan}

To prevent this in the future:
{prevention}

Sorry for the inconvenience.

Best regards,
{senderName}`,
                friendly: `Hi {recipientName},

I need to apologize for {mistake}. I know this {impact}, and I feel terrible about it.

Here's what I'm doing to fix it:
{correctionPlan}

Going forward:
{prevention}

Thanks for your understanding.

{senderName}`
            }
        }
    ],
    thankyou: [
        {
            id: 'general-thanks',
            name: 'General Thank You',
            description: 'Express gratitude for help or support',
            fields: ['reasonForThanks', 'specificImpact', 'futureCollaboration'],
            subject: 'Thank You - {reasonForThanks}',
            template: {
                formal: `Dear {recipientName},

I wanted to take a moment to express my sincere gratitude for {reasonForThanks}.

Your support has had a significant impact: {specificImpact}. This means a great deal to me and has made a real difference in the outcome.

I truly appreciate your professionalism, expertise, and willingness to help. {futureCollaboration}

Thank you once again for your valuable contribution.

With warm regards,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

Thank you so much for {reasonForThanks}. 

{specificImpact} - this really made a difference.

{futureCollaboration}

I appreciate your help!

Best regards,
{senderName}`,
                friendly: `Hi {recipientName},

Just wanted to say a big thank you for {reasonForThanks}!

{specificImpact} You really saved the day.

{futureCollaboration}

Thanks again!

{senderName}`
            }
        },
        {
            id: 'interview-thanks',
            name: 'Interview Thank You',
            description: 'Thank interviewer after job interview',
            fields: ['position', 'interviewDate', 'keyDiscussion', 'additionalInfo'],
            subject: 'Thank you for the {position} interview',
            template: {
                formal: `Dear {recipientName},

Thank you for taking the time to interview me for the {position} position on {interviewDate}. I enjoyed our conversation and learning more about the role and your organization.

Our discussion about {keyDiscussion} was particularly insightful and reinforced my enthusiasm for this opportunity.

{additionalInfo}

I am very interested in this position and believe my skills and experience would be a valuable addition to your team. Please feel free to contact me if you need any additional information.

I look forward to hearing about the next steps in the process.

Thank you again for your time and consideration.

Sincerely,
{senderName}`,
                professional: `Hi {recipientName},

Thank you for the interview for the {position} role on {interviewDate}. I really enjoyed our conversation about {keyDiscussion}.

{additionalInfo}

I'm excited about this opportunity and look forward to hearing about next steps.

Best regards,
{senderName}`,
                friendly: `Hi {recipientName},

Thanks so much for the great interview for the {position} position on {interviewDate}! 

I loved hearing about {keyDiscussion} and it got me even more excited about the role.

{additionalInfo}

Looking forward to hearing from you!

Best,
{senderName}`
            }
        }
    ],
    status: [
        {
            id: 'project-update',
            name: 'Project Status Update',
            description: 'Provide updates on project progress',
            fields: ['projectName', 'currentProgress', 'completedTasks', 'upcomingTasks', 'challenges', 'timeline'],
            subject: 'Project Update: {projectName}',
            template: {
                formal: `Dear {recipientName},

I am writing to provide you with an update on the progress of {projectName}.

Current Progress: {currentProgress}

Completed Tasks:
{completedTasks}

Upcoming Tasks:
{upcomingTasks}

Challenges and Mitigation:
{challenges}

Timeline: {timeline}

Please let me know if you have any questions or need additional information regarding this project.

Best regards,
{senderName}
{senderTitle}`,
                professional: `Hi {recipientName},

Here's the latest update on {projectName}:

Progress: {currentProgress}

Completed:
{completedTasks}

Coming up:
{upcomingTasks}

Challenges: {challenges}

Timeline: {timeline}

Let me know if you have questions.

Thanks,
{senderName}`,
                friendly: `Hi {recipientName},

Quick update on {projectName}:

We're at: {currentProgress}

Done ✓
{completedTasks}

Next up:
{upcomingTasks}

Challenges: {challenges}

Timeline: {timeline}

Any questions just let me know!

{senderName}`
            }
        }
    ],
    introduction: [
        {
            id: 'team-introduction',
            name: 'Team Member Introduction',
            description: 'Introduce a new team member',
            fields: ['newMemberName', 'position', 'background', 'startDate', 'responsibilities'],
            subject: 'Introducing {newMemberName} - New {position}',
            template: {
                formal: `Dear Team,

I am pleased to introduce {newMemberName}, who will be joining our team as {position} starting {startDate}.

{newMemberName} brings {background} to our organization.

Key responsibilities will include:
{responsibilities}

Please join me in welcoming {newMemberName} to the team. I encourage you to introduce yourselves and offer your support as they get settled in their new role.

Best regards,
{senderName}
{senderTitle}`,
                professional: `Hi Team,

I'd like to introduce {newMemberName}, our new {position} starting {startDate}.

{newMemberName} has {background}.

They'll be working on:
{responsibilities}

Please welcome {newMemberName} to the team!

Best,
{senderName}`,
                friendly: `Hi everyone!

Excited to introduce {newMemberName}, joining us as {position} on {startDate}!

{newMemberName} brings {background}.

They'll be handling:
{responsibilities}

Please give them a warm welcome!

{senderName}`
            }
        }
    ]
};

// Dynamic form fields configuration
const fieldConfigs = {
    // Professional signature fields
    empId: { label: 'Employee ID', type: 'text', placeholder: 'e.g., 2392755' },
    contactNo: { label: 'Contact Number', type: 'text', placeholder: 'e.g., +91 9915857465' },
    department: { label: 'Department', type: 'text', placeholder: 'e.g., IT Department' },
    
    // Template specific fields
    meetingPurpose: { label: 'Meeting Purpose', type: 'text', placeholder: 'e.g., Quarterly review discussion' },
    preferredDate: { label: 'Preferred Date/Time', type: 'text', placeholder: 'e.g., Next Friday at 2 PM' },
    duration: { label: 'Duration', type: 'text', placeholder: 'e.g., 1 hour' },
    location: { label: 'Location/Platform', type: 'text', placeholder: 'e.g., Conference Room A or Zoom' },
    meetingDate: { label: 'Meeting Date', type: 'text', placeholder: 'e.g., January 15, 2024' },
    keyPoints: { label: 'Key Points', type: 'textarea', placeholder: 'List the main points discussed...' },
    actionItems: { label: 'Action Items', type: 'textarea', placeholder: 'List action items and who is responsible...' },
    nextSteps: { label: 'Next Steps', type: 'textarea', placeholder: 'Describe what happens next...' },
    previousTopic: { label: 'Previous Topic', type: 'text', placeholder: 'e.g., Budget proposal' },
    timeFrame: { label: 'Time Since Last Contact', type: 'text', placeholder: 'e.g., two weeks' },
    specificRequest: { label: 'Specific Request', type: 'textarea', placeholder: 'What specifically are you following up on?' },
    proposalTitle: { label: 'Proposal Title', type: 'text', placeholder: 'e.g., Marketing Campaign Proposal' },
    submissionDate: { label: 'Submission Date', type: 'text', placeholder: 'e.g., January 10, 2024' },
    decisionTimeframe: { label: 'Expected Decision Timeframe', type: 'text', placeholder: 'e.g., by end of month' },
    delayedItem: { label: 'Delayed Item/Task', type: 'text', placeholder: 'e.g., project deliverable' },
    reason: { label: 'Reason for Delay', type: 'textarea', placeholder: 'Explain the cause of the delay...' },
    newTimeline: { label: 'New Timeline', type: 'text', placeholder: 'e.g., by Friday, January 20' },
    compensation: { label: 'Compensation/Resolution', type: 'textarea', placeholder: 'How will you make up for the delay?' },
    mistake: { label: 'Mistake/Error', type: 'text', placeholder: 'e.g., incorrect data in report' },
    impact: { label: 'Impact of Mistake', type: 'textarea', placeholder: 'How did this affect the recipient?' },
    correctionPlan: { label: 'Correction Plan', type: 'textarea', placeholder: 'Steps you are taking to fix the issue...' },
    prevention: { label: 'Prevention Measures', type: 'textarea', placeholder: 'How will you prevent this in the future?' },
    reasonForThanks: { label: 'Reason for Thanks', type: 'text', placeholder: 'e.g., your help with the presentation' },
    specificImpact: { label: 'Specific Impact', type: 'textarea', placeholder: 'How did their help make a difference?' },
    futureCollaboration: { label: 'Future Collaboration', type: 'text', placeholder: 'e.g., I look forward to working together again' },
    position: { label: 'Position/Role', type: 'text', placeholder: 'e.g., Senior Developer' },
    interviewDate: { label: 'Interview Date', type: 'text', placeholder: 'e.g., January 15, 2024' },
    keyDiscussion: { label: 'Key Discussion Point', type: 'text', placeholder: 'e.g., the new product roadmap' },
    additionalInfo: { label: 'Additional Information', type: 'textarea', placeholder: 'Any additional points you want to mention...' },
    projectName: { label: 'Project Name', type: 'text', placeholder: 'e.g., Website Redesign Project' },
    currentProgress: { label: 'Current Progress', type: 'text', placeholder: 'e.g., 75% complete' },
    completedTasks: { label: 'Completed Tasks', type: 'textarea', placeholder: 'List recently completed tasks...' },
    upcomingTasks: { label: 'Upcoming Tasks', type: 'textarea', placeholder: 'List tasks coming up...' },
    challenges: { label: 'Challenges', type: 'textarea', placeholder: 'Any issues or roadblocks...' },
    timeline: { label: 'Timeline', type: 'text', placeholder: 'e.g., Expected completion by March 1' },
    newMemberName: { label: 'New Member Name', type: 'text', placeholder: 'e.g., Sarah Johnson' },
    background: { label: 'Background', type: 'textarea', placeholder: 'Brief background and experience...' },
    startDate: { label: 'Start Date', type: 'text', placeholder: 'e.g., Monday, January 22' },
    responsibilities: { label: 'Key Responsibilities', type: 'textarea', placeholder: 'List main job responsibilities...' }
};

// Application state
let currentCategory = null;
let currentTemplate = null;
let generatedEmail = null;
let storageAllowed = false;
let isOrgTemplate = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Email generator initializing...');
    
    // Check for existing consent
    checkStorageConsent();
    
    // Initialize quick access templates
    loadQuickAccessTemplates();
    
    // Merge organizational templates with regular templates
    mergeOrganizationalTemplates();
    
    // Initialize recent templates (only if storage allowed)
    if (storageAllowed) {
        try {
            loadRecentTemplates();
            console.log('Recent templates loaded');
        } catch (error) {
            console.error('Failed to load recent templates:', error);
        }
    }
    
    setupEventListeners();
    
    // Load theme preference (only if storage allowed)
    try {
        const savedTheme = storageAllowed ? (localStorage.getItem('theme') || 'light') : 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeIcon = document.querySelector('.theme-toggle i');
        if (themeIcon) {
            themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        console.log('Theme loaded:', savedTheme);
    } catch (error) {
        console.warn('Theme initialization failed:', error);
    }
    
    console.log('Email generator initialized successfully');
});

// Event listeners setup
function setupEventListeners() {
    // Form input listeners for real-time preview (without auto-scroll)
    document.addEventListener('input', function(e) {
        if (e.target.closest('#emailForm')) {
            debounce(generatePreviewSilent, 1000)();
        }
    });
    
    // Theme toggle
    const themeButton = document.querySelector('.theme-toggle');
    if (themeButton) {
        themeButton.addEventListener('click', toggleTheme);
    }
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Category selection
function selectCategory(category, element) {
    currentCategory = category;
    
    // Update UI
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    if (element) {
        element.classList.add('selected');
    } else {
        // Fallback: find the card by category
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            if (card.onclick && card.onclick.toString().includes(category)) {
                card.classList.add('selected');
            }
        });
    }
    
    // Show template selection
    showTemplateSelection();
}

// Show template selection for category
function showTemplateSelection() {
    const templateSelection = document.getElementById('templateSelection');
    const templateList = document.getElementById('templateList');
    
    templateList.innerHTML = '';
    
    const templates = emailTemplates[currentCategory] || [];
    
    templates.forEach(template => {
        const templateElement = document.createElement('div');
        templateElement.className = 'template-item';
        templateElement.onclick = function() { selectTemplate(template, this); };
        
        templateElement.innerHTML = `
            <h4>${template.name}</h4>
            <p>${template.description}</p>
        `;
        
        templateList.appendChild(templateElement);
    });
    
    templateSelection.style.display = 'block';
    templateSelection.scrollIntoView({ behavior: 'smooth' });
}

// Template selection
function selectTemplate(template, element) {
    currentTemplate = template;
    
    // Update UI
    document.querySelectorAll('.template-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selected class to clicked template
    if (element) {
        element.classList.add('selected');
    }
    
    // Generate form
    generateForm();
    
    // Show form section
    document.getElementById('formSection').style.display = 'block';
    document.getElementById('formSection').scrollIntoView({ behavior: 'smooth' });
}

// Generate dynamic form based on template
function generateForm() {
    const dynamicFields = document.getElementById('dynamicFields');
    dynamicFields.innerHTML = '';
    
    if (!currentTemplate.fields) return;
    
    currentTemplate.fields.forEach(fieldName => {
        const config = fieldConfigs[fieldName];
        if (!config) return;
        
        const fieldDiv = document.createElement('div');
        fieldDiv.className = 'form-group';
        
        const label = document.createElement('label');
        label.setAttribute('for', fieldName);
        label.textContent = config.label + (config.required ? ' *' : '');
        
        let input;
        if (config.type === 'textarea') {
            input = document.createElement('textarea');
            input.rows = 4;
        } else {
            input = document.createElement('input');
            input.type = config.type;
        }
        
        input.id = fieldName;
        input.name = fieldName;
        input.placeholder = config.placeholder;
        if (config.required) input.required = true;
        
        fieldDiv.appendChild(label);
        fieldDiv.appendChild(input);
        dynamicFields.appendChild(fieldDiv);
    });
    
    // Add generate button
    const generateBtn = document.createElement('button');
    generateBtn.type = 'button';
    generateBtn.className = 'btn btn-primary';
    generateBtn.style.marginTop = '1rem';
    generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Email';
    generateBtn.onclick = generatePreview;
    
    dynamicFields.appendChild(generateBtn);
    
    // Add instructions
    const instructionsDiv = document.createElement('div');
    instructionsDiv.style.marginTop = '1rem';
    instructionsDiv.style.padding = '1rem';
    instructionsDiv.style.backgroundColor = 'var(--background-color)';
    instructionsDiv.style.borderRadius = '8px';
    instructionsDiv.style.border = '1px solid var(--border-color)';
    
    const instructions = document.createElement('p');
    instructions.style.margin = '0';
    instructions.style.fontSize = '0.9rem';
    instructions.style.color = 'var(--text-secondary)';
    instructions.innerHTML = '<i class="fas fa-info-circle"></i> <strong>Instructions:</strong><br>1. Fill in your name and recipient name (required)<br>2. Add your professional signature details (Employee ID, Contact, Department)<br>3. Complete the template-specific fields below<br>4. Click "Generate Email" to create your professional email with signature';
    
    instructionsDiv.appendChild(instructions);
    dynamicFields.appendChild(instructionsDiv);
}

// Generate email preview (with scrolling)
function generatePreview() {
    // Add loading state
    const generateBtn = document.querySelector('.btn[onclick="generatePreview"]');
    if (generateBtn) {
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        generateBtn.disabled = true;
    }
    
    // Small delay to show loading state
    setTimeout(() => {
        generatePreviewSilent();
        
        // Show preview section and scroll to it
        document.getElementById('previewSection').style.display = 'block';
        document.getElementById('previewSection').scrollIntoView({ behavior: 'smooth' });
        
        // Reset button
        if (generateBtn) {
            generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Email';
            generateBtn.disabled = false;
        }
        
        if (generatedEmail) {
            showToast('Email generated successfully!', 'success');
        }
    }, 300);
}

// Generate professional signature
function generateSignature(data, tone) {
    const parts = [];
    
    if (tone === 'formal') {
        parts.push('Thanks & Regards,');
    } else {
        parts.push('Thanks & Regards,');
    }
    
    parts.push(data.senderName || '[Your Name]');
    
    if (data.senderTitle) {
        parts.push(data.senderTitle);
    }
    
    if (data.department) {
        parts.push(data.department);
    }
    
    if (data.empId) {
        parts.push(`EMP - ${data.empId}`);
    }
    
    if (data.contactNo) {
        parts.push(data.contactNo);
    }
    
    if (data.company && tone === 'formal') {
        parts.push(data.company);
    }
    
    return parts.join('\n');
}

// Generate email preview silently (without scrolling)
function generatePreviewSilent() {
    if (!currentTemplate) return;
    
    const form = document.getElementById('emailForm');
    const formData = new FormData(form);
    const data = {};
    
    // Convert FormData to regular object
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Only show preview if we have basic required fields
    const hasRequiredFields = data.senderName && data.senderName.trim() && 
                             data.recipientName && data.recipientName.trim();
    if (!hasRequiredFields) {
        document.getElementById('previewSection').style.display = 'none';
        
        // Provide helpful feedback for missing required fields
        if (!data.senderName || !data.senderName.trim()) {
            const senderNameField = document.getElementById('senderName');
            if (senderNameField) {
                senderNameField.style.borderColor = 'var(--danger-color)';
                setTimeout(() => {
                    senderNameField.style.borderColor = '';
                }, 3000);
            }
        }
        
        if (!data.recipientName || !data.recipientName.trim()) {
            const recipientNameField = document.getElementById('recipientName');
            if (recipientNameField) {
                recipientNameField.style.borderColor = 'var(--danger-color)';
                setTimeout(() => {
                    recipientNameField.style.borderColor = '';
                }, 3000);
            }
        }
        
        return;
    }
    
    // Validate template structure
    if (!currentTemplate.template || !currentTemplate.subject) {
        console.error('Invalid template structure:', currentTemplate);
        showToast('Template data is invalid', 'error');
        return;
    }
    
    // Get tone
    const tone = data.tone || 'formal';
    
    // Get template content
    let subject = currentTemplate.subject;
    let content = currentTemplate.template[tone];
    
    // Replace placeholders
    Object.keys(data).forEach(key => {
        const placeholder = `{${key}}`;
        const value = data[key] || `[${key}]`;
        subject = subject.replace(new RegExp(placeholder, 'g'), value);
        content = content.replace(new RegExp(placeholder, 'g'), value);
    });
    
    // Handle field name aliases for compatibility between basic and organizational templates
    if (data.recipientName) {
        // Replace {userName} with recipientName value for organizational templates
        subject = subject.replace(/{userName}/g, data.recipientName);
        content = content.replace(/{userName}/g, data.recipientName);
    }
    
    if (data.senderName) {
        // Replace {employeeName} with senderName value if needed
        subject = subject.replace(/{employeeName}/g, data.senderName);
        content = content.replace(/{employeeName}/g, data.senderName);
    }
    
    // Always add professional signature
    // First, clean up any existing simple signatures
    content = content.replace(/\n\n?(Thanks,|Best,|Regards,|Sincerely,|Best regards,|With warm regards,|Thanks!|Thanks again!)\s*\n?\{senderName\}\s*\{senderTitle\}?/gi, '');
    content = content.replace(/\n\n?(Thanks,|Best,|Regards,|Sincerely,|Best regards,|With warm regards,|Thanks!|Thanks again!)\s*\n?\{senderName\}/gi, '');
    content = content.replace(/\n\n?(Thanks,|Best,|Regards,|Sincerely,|Best regards,|With warm regards,|Thanks!|Thanks again!)\s*$/gi, '');
    
    // Also clean up bare {senderName} and {senderTitle} at the end
    content = content.replace(/\n\n?\{senderName\}\s*\{senderTitle\}?\s*$/gi, '');
    content = content.replace(/\n\n?\{senderName\}\s*$/gi, '');
    content = content.replace(/\n\n?\{senderTitle\}\s*$/gi, '');
    
    // Add professional signature
    const signature = generateSignature(data, tone);
    content = content.trim() + '\n\n' + signature;
    
    // Format content (replace line breaks with HTML)
    content = content.replace(/\n/g, '<br>');
    
    // Store generated email with form data
    generatedEmail = {
        subject: subject,
        content: content.replace(/<br>/g, '\n'),
        template: currentTemplate.name,
        templateId: currentTemplate.id,
        category: currentCategory,
        timestamp: new Date().toISOString(),
        formData: { ...data }, // Store all form data for reuse
        tone: tone
    };
    
    // Update preview (use textContent for security, then replace line breaks)
    document.getElementById('previewSubject').textContent = subject;
    const previewElement = document.getElementById('previewContent');
    previewElement.textContent = content.replace(/<br>/g, '\n');
    previewElement.style.whiteSpace = 'pre-wrap';
    
    // Show preview section (but don't scroll)
    document.getElementById('previewSection').style.display = 'block';
}

// Copy email to clipboard
async function copyEmail() {
    if (!generatedEmail) {
        showToast('No email to copy - please generate an email first', 'error');
        return;
    }
    
    // Validate email content
    if (!generatedEmail.subject || !generatedEmail.content) {
        showToast('Email content is incomplete', 'error');
        return;
    }
    
    const emailText = `Subject: ${generatedEmail.subject}\n\n${generatedEmail.content}`;
    
    try {
        // Check if clipboard API is available
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(emailText);
        } else {
            // Fallback for older browsers or non-HTTPS contexts
            const textArea = document.createElement('textarea');
            textArea.value = emailText;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            const successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            
            if (!successful) {
                throw new Error('Copy command failed');
            }
        }
        
        showToast('Email copied to clipboard!', 'success');
        
        // Save to recent templates
        saveToRecent();
        
    } catch (err) {
        console.error('Copy failed:', err);
        showToast('Failed to copy email - please select and copy manually', 'error');
        
        // Show the email content in a modal-like alert as last resort
        const emailPreview = `SUBJECT: ${generatedEmail.subject}\n\n${generatedEmail.content}`;
        if (confirm('Copy failed. Click OK to see the email text to copy manually.')) {
            alert(emailPreview);
        }
    }
}

// Save template to recent
function saveToRecent() {
    if (!storageAllowed) {
        console.log('Storage not allowed, skipping save to recent');
        return;
    }
    
    if (!generatedEmail) {
        console.warn('No generated email to save');
        return;
    }
    
    try {
        let recent = JSON.parse(safeLocalStorageGet('recentTemplates', '[]'));
        
        // Add organizational template indicator
        generatedEmail.isOrgTemplate = isOrgTemplate;
        
        // Add new template to beginning
        recent.unshift(generatedEmail);
        
        // Keep only last 10
        recent = recent.slice(0, 10);
        
        if (safeLocalStorageSet('recentTemplates', JSON.stringify(recent))) {
            loadRecentTemplates();
            console.log('Template saved to recent:', generatedEmail.subject);
        }
    } catch (error) {
        console.error('Failed to save template to recent:', error);
        showToast('Failed to save template', 'error');
    }
}

// Load and display recent templates
function loadRecentTemplates() {
    if (!storageAllowed) {
        const recentSection = document.getElementById('recentTemplates');
        if (recentSection) {
            recentSection.style.display = 'none';
        }
        return;
    }
    
    try {
        const recent = JSON.parse(safeLocalStorageGet('recentTemplates', '[]'));
        const recentList = document.getElementById('recentList');
        const recentSection = document.getElementById('recentTemplates');
        
        if (!recentList || !recentSection) {
            console.warn('Recent templates elements not found');
            return;
        }
        
        if (!Array.isArray(recent) || recent.length === 0) {
            recentSection.style.display = 'none';
            return;
        }
        
        recentSection.style.display = 'block';
        recentList.innerHTML = '';
        
        recent.forEach((email, index) => {
            // Validate email object
            if (!email || !email.subject || !email.template) {
                console.warn('Invalid email template at index:', index);
                return;
            }
            
            const recentItem = document.createElement('div');
            recentItem.className = 'recent-item';
            
            // Add organizational template indicator
            const orgIndicator = email.isOrgTemplate ? '<span class="org-indicator">🏢</span>' : '';
            
            recentItem.innerHTML = `
                <div class="recent-item-content">
                    <h4>${email.subject} ${orgIndicator}</h4>
                    <p>${email.template} • ${formatDate(email.timestamp)}</p>
                </div>
                <div class="recent-item-actions">
                    <button onclick="reuseTemplate(${index})" title="Reuse">
                        <i class="fas fa-redo"></i>
                    </button>
                    <button onclick="copyRecentEmail(${index})" title="Copy">
                        <i class="fas fa-copy"></i>
                    </button>
                    <button onclick="deleteRecentTemplate(${index})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            recentList.appendChild(recentItem);
        });
    } catch (error) {
        console.error('Failed to load recent templates:', error);
        const recentSection = document.getElementById('recentTemplates');
        if (recentSection) {
            recentSection.style.display = 'none';
        }
    }
}

// Reuse a recent template
function reuseTemplate(index) {
    const recent = JSON.parse(localStorage.getItem('recentTemplates') || '[]');
    const email = recent[index];
    
    if (!email) return;
    
    // Find and select the original template if available
    if (email.category && email.templateId) {
        currentCategory = email.category;
        const templates = emailTemplates[email.category];
        if (templates) {
            currentTemplate = templates.find(t => t.id === email.templateId);
        }
    }
    
    // Populate form fields if form data is available
    if (email.formData) {
        Object.keys(email.formData).forEach(key => {
            const element = document.getElementById(key);
            if (element && email.formData[key]) {
                element.value = email.formData[key];
            }
        });
        
        // Show the form sections
        if (currentTemplate) {
            document.getElementById('templateSelection').style.display = 'block';
            document.getElementById('formSection').style.display = 'block';
            
            // Update category selection UI
            document.querySelectorAll('.category-card').forEach(card => {
                card.classList.remove('selected');
                if (card.onclick.toString().includes(currentCategory)) {
                    card.classList.add('selected');
                }
            });
            
            // Show template selection
            showTemplateSelection();
            
            // Select the specific template
            setTimeout(() => {
                document.querySelectorAll('.template-item').forEach(item => {
                    item.classList.remove('selected');
                    if (item.querySelector('h4').textContent === currentTemplate.name) {
                        item.classList.add('selected');
                    }
                });
            }, 50);
            
            // Generate form for the template
            generateForm();
            
            // Re-populate form fields after generating form
            setTimeout(() => {
                Object.keys(email.formData).forEach(key => {
                    const element = document.getElementById(key);
                    if (element && email.formData[key]) {
                        element.value = email.formData[key];
                    }
                });
            }, 100);
        }
    }
    
    // Set the generated email for copying
    generatedEmail = email;
    
    // Update preview (use textContent for security)
    document.getElementById('previewSubject').textContent = email.subject;
    const previewElement = document.getElementById('previewContent');
    previewElement.textContent = email.content;
    previewElement.style.whiteSpace = 'pre-wrap';
    
    // Show preview section
    document.getElementById('previewSection').style.display = 'block';
    document.getElementById('previewSection').scrollIntoView({ behavior: 'smooth' });
    
    showToast('Template loaded - you can modify and regenerate if needed', 'info');
}

// Copy recent email
async function copyRecentEmail(index) {
    const recent = JSON.parse(localStorage.getItem('recentTemplates') || '[]');
    const email = recent[index];
    
    if (!email) return;
    
    const emailText = `Subject: ${email.subject}\n\n${email.content}`;
    
    try {
        await navigator.clipboard.writeText(emailText);
        showToast('Email copied to clipboard!', 'success');
    } catch (err) {
        showToast('Failed to copy email', 'error');
    }
}

// Delete recent template
function deleteRecentTemplate(index) {
    let recent = JSON.parse(localStorage.getItem('recentTemplates') || '[]');
    recent.splice(index, 1);
    localStorage.setItem('recentTemplates', JSON.stringify(recent));
    loadRecentTemplates();
    showToast('Template deleted', 'info');
}

// Save current template
function saveTemplate() {
    if (!generatedEmail) {
        showToast('No email to save - please generate an email first', 'error');
        return;
    }
    
    try {
        const savedTemplates = JSON.parse(localStorage.getItem('savedTemplates') || '[]');
        const templateToSave = {
            ...generatedEmail,
            id: Date.now().toString(),
            saved: true
        };
        
        savedTemplates.push(templateToSave);
        localStorage.setItem('savedTemplates', JSON.stringify(savedTemplates));
        
        showToast('Template saved successfully!', 'success');
        console.log('Template saved:', templateToSave.subject);
    } catch (error) {
        console.error('Failed to save template:', error);
        showToast('Failed to save template', 'error');
    }
}

// Generate new email (reset form)
function generateNew() {
    try {
        // Reset form
        const emailForm = document.getElementById('emailForm');
        if (emailForm) {
            emailForm.reset();
        }
        
        // Hide sections
        const sectionsToHide = ['templateSelection', 'formSection', 'previewSection'];
        sectionsToHide.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.style.display = 'none';
            }
        });
        
        // Clear selections
        document.querySelectorAll('.category-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Reset state
        currentCategory = null;
        currentTemplate = null;
        generatedEmail = null;
        
        // Clear any field error states
        document.querySelectorAll('input, textarea, select').forEach(field => {
            field.style.borderColor = '';
        });
        
        // Scroll to top
        const templateCategories = document.querySelector('.template-categories');
        if (templateCategories) {
            templateCategories.scrollIntoView({ behavior: 'smooth' });
        }
        
        showToast('Ready for new email', 'info');
        
    } catch (error) {
        console.error('Error resetting form:', error);
        // Force page reload as last resort
        if (confirm('Error resetting form. Reload page?')) {
            window.location.reload();
        }
    }
}

// Theme toggle
function toggleTheme() {
    try {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Save theme preference only if storage is allowed
        if (storageAllowed) {
            safeLocalStorageSet('theme', newTheme);
        }
        
        const icon = document.querySelector('.theme-toggle i');
        if (icon) {
            icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        
        const storageNote = storageAllowed ? '' : ' (not saved)';
        showToast(`Switched to ${newTheme} theme${storageNote}`, 'info');
    } catch (error) {
        console.error('Theme toggle failed:', error);
        showToast('Theme toggle failed', 'error');
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    
    // Set toast color based on type
    toast.className = 'toast show';
    if (type === 'error') {
        toast.style.background = 'var(--danger-color)';
    } else if (type === 'info') {
        toast.style.background = 'var(--warning-color)';
    } else {
        toast.style.background = 'var(--success-color)';
    }
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString();
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + C to copy when preview is visible
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && generatedEmail) {
        const previewSection = document.getElementById('previewSection');
        if (previewSection.style.display === 'block') {
            e.preventDefault();
            copyEmail();
        }
    }
    
    // Escape to generate new
    if (e.key === 'Escape') {
        generateNew();
    }
});

// Export functionality (bonus feature)
function exportEmail(format = 'txt') {
    if (!generatedEmail) return;
    
    const content = `Subject: ${generatedEmail.subject}\n\n${generatedEmail.content}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `email-${Date.now()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Email exported!', 'success');
}

// Debug function - call from browser console to check saved templates
function debugTemplates() {
    console.log('=== EMAIL GENERATOR DEBUG INFO ===');
    
    try {
        const recent = JSON.parse(localStorage.getItem('recentTemplates') || '[]');
        const saved = JSON.parse(localStorage.getItem('savedTemplates') || '[]');
        
        console.log('Recent Templates:', recent.length);
        recent.forEach((email, index) => {
            console.log(`${index + 1}. ${email.subject} (${email.template}) - ${email.timestamp}`);
            if (email.formData) {
                console.log('   Form Data:', Object.keys(email.formData));
            } else {
                console.log('   ❌ No form data saved');
            }
        });
        
        console.log('\nSaved Templates:', saved.length);
        saved.forEach((email, index) => {
            console.log(`${index + 1}. ${email.subject} (${email.template}) - ${email.timestamp}`);
        });
        
        console.log('\nCurrent State:');
        console.log('Current Category:', currentCategory);
        console.log('Current Template:', currentTemplate?.name);
        console.log('Generated Email:', generatedEmail?.subject);
        
        console.log('\nLocalStorage Usage:');
        const recentSize = JSON.stringify(recent).length;
        const savedSize = JSON.stringify(saved).length;
        console.log(`Recent: ${recentSize} chars, Saved: ${savedSize} chars`);
        
    } catch (error) {
        console.error('Debug failed:', error);
    }
    
    console.log('=== END DEBUG INFO ===');
}

// Make debug function available globally
window.debugTemplates = debugTemplates;

// Privacy and Cookie Consent Functions
function checkStorageConsent() {
    try {
        const consent = localStorage.getItem('storageConsent');
        if (consent === 'accepted') {
            storageAllowed = true;
            console.log('Storage consent: Granted');
        } else if (consent === 'declined') {
            storageAllowed = false;
            console.log('Storage consent: Declined');
        } else {
            // Show consent banner for first-time users
            setTimeout(() => {
                showCookieConsent();
            }, 1000);
        }
    } catch (error) {
        // If localStorage is blocked, show consent banner
        setTimeout(() => {
            showCookieConsent();
        }, 1000);
    }
}

function showCookieConsent() {
    const banner = document.getElementById('cookieConsent');
    if (banner) {
        banner.classList.add('show');
    }
}

function hideCookieConsent() {
    const banner = document.getElementById('cookieConsent');
    if (banner) {
        banner.classList.remove('show');
    }
}

function acceptCookies() {
    try {
        localStorage.setItem('storageConsent', 'accepted');
        storageAllowed = true;
        hideCookieConsent();
        
        // Initialize storage-dependent features
        loadRecentTemplates();
        
        showToast('Privacy settings saved - template storage enabled!', 'success');
        console.log('User accepted storage consent');
    } catch (error) {
        console.error('Failed to save consent:', error);
        showToast('Storage not available - continuing without save features', 'info');
    }
}

function declineCookies() {
    try {
        localStorage.setItem('storageConsent', 'declined');
        storageAllowed = false;
        hideCookieConsent();
        
        showToast('Privacy respected - using app without storage', 'info');
        console.log('User declined storage consent');
    } catch (error) {
        // Even if localStorage fails, respect user choice
        storageAllowed = false;
        hideCookieConsent();
        showToast('Privacy respected - using app without storage', 'info');
    }
}

function showPrivacyInfo() {
    const modal = document.getElementById('privacyModal');
    if (modal) {
        modal.classList.add('show');
    }
}

function closePrivacyInfo() {
    const modal = document.getElementById('privacyModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Organizational Template Functions
function mergeOrganizationalTemplates() {
    try {
        if (window.organizationalTemplates && window.orgFieldConfigs) {
            // Merge field configurations
            Object.assign(fieldConfigs, orgFieldConfigs);
            
            // Add organizational templates to main templates object
            Object.assign(emailTemplates, organizationalTemplates);
            
            console.log('Organizational templates merged successfully');
        }
    } catch (error) {
        console.warn('Failed to load organizational templates:', error);
    }
}

function selectOrgCategory(category, element) {
    currentCategory = category;
    isOrgTemplate = true;
    
    // Update UI
    document.querySelectorAll('.org-category-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    if (element) {
        element.classList.add('selected');
    }
    
    // Show template selection
    showTemplateSelection();
    
    // Scroll to template selection
    document.getElementById('templateSelection').scrollIntoView({ behavior: 'smooth' });
}

function loadQuickAccessTemplates() {
    try {
        if (window.quickAccessTemplates) {
            const quickAccessGrid = document.getElementById('quickAccessGrid');
            if (!quickAccessGrid) return;
            
            quickAccessGrid.innerHTML = '';
            
            quickAccessTemplates.forEach(quickTemplate => {
                const quickCard = document.createElement('div');
                quickCard.className = 'quick-access-card';
                quickCard.onclick = () => useQuickTemplate(quickTemplate);
                
                quickCard.innerHTML = `
                    <h4>${quickTemplate.name}</h4>
                    <p>Pre-configured template ready to use</p>
                    <span class="quick-access-tag">Quick Start</span>
                `;
                
                quickAccessGrid.appendChild(quickCard);
            });
        }
    } catch (error) {
        console.warn('Failed to load quick access templates:', error);
    }
}

function useQuickTemplate(quickTemplate) {
    try {
        // Find the actual template
        const templates = emailTemplates[quickTemplate.category];
        if (!templates) return;
        
        const template = templates.find(t => t.id === quickTemplate.template);
        if (!template) return;
        
        // Set up the template
        currentCategory = quickTemplate.category;
        currentTemplate = template;
        isOrgTemplate = false;
        
        // Show form section
        document.getElementById('formSection').style.display = 'block';
        generateForm();
        
        // Pre-fill with quick template data
        setTimeout(() => {
            if (quickTemplate.prefill) {
                Object.keys(quickTemplate.prefill).forEach(key => {
                    const element = document.getElementById(key);
                    if (element) {
                        element.value = quickTemplate.prefill[key];
                    }
                });
            }
            
            // Auto-generate if we have basic info
            const senderName = document.getElementById('senderName');
            const recipientName = document.getElementById('recipientName');
            
            if (senderName && senderName.value && recipientName && recipientName.value) {
                generatePreview();
            }
        }, 100);
        
        // Scroll to form
        document.getElementById('formSection').scrollIntoView({ behavior: 'smooth' });
        
        showToast(`Quick template loaded: ${quickTemplate.name}`, 'success');
        
    } catch (error) {
        console.error('Failed to use quick template:', error);
        showToast('Failed to load quick template', 'error');
    }
}

// Enhanced Storage Functions (Privacy-aware)
function safeLocalStorageSet(key, value) {
    if (!storageAllowed) {
        console.log('Storage not allowed, skipping save for:', key);
        return false;
    }
    
    try {
        localStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
        showToast('Storage quota exceeded - some data may not be saved', 'error');
        return false;
    }
}

function safeLocalStorageGet(key, defaultValue = null) {
    if (!storageAllowed) {
        return defaultValue;
    }
    
    try {
        return localStorage.getItem(key) || defaultValue;
    } catch (error) {
        console.error('Failed to read from localStorage:', error);
        return defaultValue;
    }
}

// Clear all stored data (for privacy)
function clearAllStoredData() {
    try {
        const keysToRemove = ['recentTemplates', 'savedTemplates', 'theme'];
        keysToRemove.forEach(key => {
            localStorage.removeItem(key);
        });
        
        // Reset application state
        currentCategory = null;
        currentTemplate = null;
        generatedEmail = null;
        
        // Hide recent templates section
        const recentSection = document.getElementById('recentTemplates');
        if (recentSection) {
            recentSection.style.display = 'none';
        }
        
        showToast('All stored data cleared successfully', 'success');
        console.log('All stored data cleared');
        
    } catch (error) {
        console.error('Failed to clear stored data:', error);
        showToast('Failed to clear some stored data', 'error');
    }
}

// Add data export functionality
function exportUserData() {
    if (!storageAllowed) {
        showToast('No data to export - storage is disabled', 'info');
        return;
    }
    
    try {
        const recent = safeLocalStorageGet('recentTemplates', '[]');
        const saved = safeLocalStorageGet('savedTemplates', '[]');
        const theme = safeLocalStorageGet('theme', 'light');
        
        const exportData = {
            recentTemplates: JSON.parse(recent),
            savedTemplates: JSON.parse(saved),
            theme: theme,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `email-templates-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('Data exported successfully!', 'success');
        
    } catch (error) {
        console.error('Failed to export data:', error);
        showToast('Failed to export data', 'error');
    }
} 