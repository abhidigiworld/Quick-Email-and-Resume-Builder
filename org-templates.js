const organizationalTemplates = {
    hr: [
        {
            id: 'leave-approval',
            name: 'Leave Request Approval',
            description: 'Approve or acknowledge employee leave requests',
            category: 'hr',
            fields: ['employeeName', 'leaveType', 'leaveDates', 'leaveReason'],
            subject: 'Leave Request Approved - {employeeName}',
            quickFill: {
                senderTitle: 'HR Manager',
                department: 'Human Resources'
            },
            template: {
                formal: `Dear {employeeName},

Your {leaveType} request for {leaveDates} has been approved.

Leave Details:
• Type: {leaveType}
• Dates: {leaveDates}
• Reason: {leaveReason}

Please ensure all pending work is completed or properly handed over before your leave begins.

We wish you a restful time off.`,
                professional: `Hi {employeeName},

Your {leaveType} request for {leaveDates} has been approved.

Details: {leaveReason}

Please complete any pending tasks before your leave. Enjoy your time off!`,
                friendly: `Hi {employeeName},

Good news! Your {leaveType} for {leaveDates} is approved.

Have a great time off!`
            }
        },
        {
            id: 'policy-update',
            name: 'Policy Update Notification',
            description: 'Notify employees about policy changes',
            category: 'hr',
            fields: ['policyName', 'effectiveDate', 'keyChanges', 'actionRequired'],
            subject: 'Important: {policyName} Policy Update',
            quickFill: {
                senderTitle: 'HR Manager',
                department: 'Human Resources'
            },
            template: {
                formal: `Dear Team,

We are writing to inform you about important updates to our {policyName} policy, effective {effectiveDate}.

Key Changes:
{keyChanges}

Action Required:
{actionRequired}

Please review the updated policy document and acknowledge your understanding by replying to this email.

If you have any questions, please don't hesitate to contact the HR department.`,
                professional: `Hi Team,

Important update: Our {policyName} policy has been revised, effective {effectiveDate}.

Key Changes:
{keyChanges}

What you need to do:
{actionRequired}

Please review and confirm your understanding by replying to this email.`,
                friendly: `Hi everyone!

Quick heads up - we've updated our {policyName} policy starting {effectiveDate}.

What's new:
{keyChanges}

Action needed: {actionRequired}

Let us know if you have questions!`
            }
        }
    ],
    it: [
        {
            id: 'system-maintenance',
            name: 'System Maintenance Notice',
            description: 'Notify about scheduled system maintenance',
            category: 'it',
            fields: ['systemName', 'maintenanceDate', 'maintenanceTime', 'expectedDuration', 'alternativeAccess'],
            subject: 'Scheduled Maintenance: {systemName} - {maintenanceDate}',
            quickFill: {
                senderTitle: 'IT Administrator',
                department: 'Information Technology'
            },
            template: {
                formal: `Dear All,

This is to inform you about scheduled maintenance for {systemName}.

Maintenance Details:
• System: {systemName}
• Date: {maintenanceDate}
• Time: {maintenanceTime}
• Expected Duration: {expectedDuration}

During this period, {systemName} will be unavailable. {alternativeAccess}

We apologize for any inconvenience and appreciate your patience.`,
                professional: `Hi Team,

Scheduled maintenance alert for {systemName}:

When: {maintenanceDate} at {maintenanceTime}
Duration: {expectedDuration}

{alternativeAccess}

Thanks for your patience!`,
                friendly: `Hey everyone!

Quick maintenance update for {systemName}:

📅 {maintenanceDate} at {maintenanceTime}
⏱️ Should take about {expectedDuration}

{alternativeAccess}

Thanks for your understanding!`
            }
        },
        {
            id: 'password-reset',
            name: 'Password Reset Instructions',
            description: 'Provide password reset guidance to users',
            category: 'it',
            fields: ['userName', 'systemName', 'resetInstructions', 'supportContact'],
            subject: 'Password Reset Instructions - {systemName}',
            quickFill: {
                senderTitle: 'IT Support',
                department: 'Information Technology'
            },
            template: {
                formal: `Dear {userName},

Your password reset request for {systemName} has been processed.

Reset Instructions:
{resetInstructions}

If you encounter any issues during the password reset process, please contact our IT support team at {supportContact}.

For security reasons, please ensure your new password meets our security requirements and is unique to this system.`,
                professional: `Hi {userName},

Your {systemName} password reset is ready.

Instructions:
{resetInstructions}

Need help? Contact us at {supportContact}

Remember to use a strong, unique password!`,
                friendly: `Hi {userName}!

Your {systemName} password reset is all set up.

Here's what to do:
{resetInstructions}

Stuck? Just reach out to {supportContact} - we're here to help!`
            }
        }
    ],
    management: [
        {
            id: 'team-announcement',
            name: 'Team Announcement',
            description: 'Make important announcements to team members',
            category: 'management',
            fields: ['announcementTitle', 'announcementDetails', 'effectiveDate', 'contactPerson'],
            subject: 'Important Announcement: {announcementTitle}',
            quickFill: {
                senderTitle: 'Team Lead',
                department: 'Management'
            },
            template: {
                formal: `Dear Team,

I am pleased to announce {announcementTitle}.

Details:
{announcementDetails}

This will be effective from {effectiveDate}.

For any questions or clarifications, please contact {contactPerson}.

Thank you for your continued dedication and support.`,
                professional: `Hi Team,

Exciting news: {announcementTitle}

{announcementDetails}

Effective: {effectiveDate}

Questions? Reach out to {contactPerson}

Thanks for all your great work!`,
                friendly: `Hey team!

Great news to share: {announcementTitle}

{announcementDetails}

Starting {effectiveDate}

Any questions? Just ask {contactPerson}!`
            }
        },
        {
            id: 'performance-feedback',
            name: 'Performance Feedback',
            description: 'Provide constructive performance feedback',
            category: 'management',
            fields: ['employeeName', 'reviewPeriod', 'strengths', 'areasForImprovement', 'nextSteps'],
            subject: 'Performance Review Feedback - {employeeName}',
            quickFill: {
                senderTitle: 'Manager',
                department: 'Management'
            },
            template: {
                formal: `Dear {employeeName},

Thank you for your hard work during the {reviewPeriod} review period. I wanted to share some feedback on your performance.

Strengths:
{strengths}

Areas for Improvement:
{areasForImprovement}

Next Steps:
{nextSteps}

I look forward to supporting your continued growth and success. Please let me know if you would like to discuss this feedback further.`,
                professional: `Hi {employeeName},

Great work during {reviewPeriod}! Here's your performance feedback:

What you're doing well:
{strengths}

Growth opportunities:
{areasForImprovement}

Moving forward:
{nextSteps}

Let's schedule a chat if you'd like to discuss this further.`,
                friendly: `Hi {employeeName}!

Thanks for all your hard work during {reviewPeriod}!

You're excelling at:
{strengths}

Let's work on:
{areasForImprovement}

Our plan:
{nextSteps}

Great job overall!`
            }
        }
    ],
    client: [
        {
            id: 'project-update',
            name: 'Client Project Update',
            description: 'Update clients on project progress',
            category: 'client',
            fields: ['clientName', 'projectName', 'currentStatus', 'completedMilestones', 'upcomingTasks', 'nextMeeting'],
            subject: 'Project Update: {projectName}',
            quickFill: {
                senderTitle: 'Project Manager',
                department: 'Project Management'
            },
            template: {
                formal: `Dear {clientName},

I hope this message finds you well. I am writing to provide you with an update on the {projectName} project.

Current Status: {currentStatus}

Completed Milestones:
{completedMilestones}

Upcoming Tasks:
{upcomingTasks}

Next Meeting: {nextMeeting}

Should you have any questions or concerns, please do not hesitate to contact me. We remain committed to delivering excellence on this project.`,
                professional: `Hi {clientName},

Quick update on {projectName}:

Status: {currentStatus}

Recently completed:
{completedMilestones}

Coming up:
{upcomingTasks}

Next meeting: {nextMeeting}

Any questions? Just let me know!`,
                friendly: `Hi {clientName}!

Exciting progress on {projectName}!

We're at: {currentStatus}

Just finished:
{completedMilestones}

Next up:
{upcomingTasks}

See you at our next meeting on {nextMeeting}!`
            }
        },
        {
            id: 'proposal-submission',
            name: 'Proposal Submission',
            description: 'Submit proposals to clients',
            category: 'client',
            fields: ['clientName', 'proposalTitle', 'proposalSummary', 'deliveryTimeline', 'nextSteps'],
            subject: 'Proposal Submission: {proposalTitle}',
            quickFill: {
                senderTitle: 'Business Development Manager',
                department: 'Sales'
            },
            template: {
                formal: `Dear {clientName},

Thank you for the opportunity to submit our proposal for {proposalTitle}.

Proposal Summary:
{proposalSummary}

Delivery Timeline: {deliveryTimeline}

Next Steps:
{nextSteps}

We are confident that our solution will meet your requirements and exceed your expectations. We look forward to discussing this proposal with you in detail.`,
                professional: `Hi {clientName},

Thanks for the opportunity to propose on {proposalTitle}!

Overview:
{proposalSummary}

Timeline: {deliveryTimeline}

What's next:
{nextSteps}

Excited to discuss this with you!`,
                friendly: `Hi {clientName}!

Thanks for letting us propose on {proposalTitle}!

Here's what we're thinking:
{proposalSummary}

We can deliver by: {deliveryTimeline}

{nextSteps}

Looking forward to chatting about it!`
            }
        }
    ]
};

// Common organizational field configurations
const orgFieldConfigs = {
    employeeName: { label: 'Employee Name', type: 'text', placeholder: 'e.g., John Smith' },
    leaveType: { label: 'Leave Type', type: 'select', options: ['Annual Leave', 'Sick Leave', 'Personal Leave', 'Maternity/Paternity Leave', 'Emergency Leave'] },
    leaveDates: { label: 'Leave Dates', type: 'text', placeholder: 'e.g., March 15-20, 2024' },
    leaveReason: { label: 'Leave Reason', type: 'textarea', placeholder: 'Brief reason for leave request...' },
    policyName: { label: 'Policy Name', type: 'text', placeholder: 'e.g., Remote Work Policy' },
    effectiveDate: { label: 'Effective Date', type: 'text', placeholder: 'e.g., April 1, 2024' },
    keyChanges: { label: 'Key Changes', type: 'textarea', placeholder: 'List the main policy changes...' },
    actionRequired: { label: 'Action Required', type: 'textarea', placeholder: 'What employees need to do...' },
    systemName: { label: 'System Name', type: 'text', placeholder: 'e.g., Email Server' },
    maintenanceDate: { label: 'Maintenance Date', type: 'text', placeholder: 'e.g., Saturday, March 30, 2024' },
    maintenanceTime: { label: 'Maintenance Time', type: 'text', placeholder: 'e.g., 11:00 PM - 3:00 AM' },
    expectedDuration: { label: 'Expected Duration', type: 'text', placeholder: 'e.g., 4 hours' },
    alternativeAccess: { label: 'Alternative Access', type: 'textarea', placeholder: 'Alternative methods or systems to use during maintenance...' },
    userName: { label: 'User Name', type: 'text', placeholder: 'e.g., john.smith' },
    resetInstructions: { label: 'Reset Instructions', type: 'textarea', placeholder: 'Step-by-step password reset instructions...' },
    supportContact: { label: 'Support Contact', type: 'text', placeholder: 'e.g., it-support@company.com' },
    announcementTitle: { label: 'Announcement Title', type: 'text', placeholder: 'e.g., New Office Location' },
    announcementDetails: { label: 'Announcement Details', type: 'textarea', placeholder: 'Detailed information about the announcement...' },
    contactPerson: { label: 'Contact Person', type: 'text', placeholder: 'e.g., Sarah Johnson (HR)' },
    reviewPeriod: { label: 'Review Period', type: 'text', placeholder: 'e.g., Q1 2024' },
    strengths: { label: 'Strengths', type: 'textarea', placeholder: 'Positive performance highlights...' },
    areasForImprovement: { label: 'Areas for Improvement', type: 'textarea', placeholder: 'Areas where growth is needed...' },
    nextSteps: { label: 'Next Steps', type: 'textarea', placeholder: 'Action items and goals...' },
    clientName: { label: 'Client Name', type: 'text', placeholder: 'e.g., ABC Corporation' },
    projectName: { label: 'Project Name', type: 'text', placeholder: 'e.g., Website Redesign' },
    currentStatus: { label: 'Current Status', type: 'text', placeholder: 'e.g., 75% complete' },
    completedMilestones: { label: 'Completed Milestones', type: 'textarea', placeholder: 'Recently completed tasks and milestones...' },
    upcomingTasks: { label: 'Upcoming Tasks', type: 'textarea', placeholder: 'Next phase tasks and deliverables...' },
    nextMeeting: { label: 'Next Meeting', type: 'text', placeholder: 'e.g., Friday, April 5 at 2 PM' },
    proposalTitle: { label: 'Proposal Title', type: 'text', placeholder: 'e.g., Digital Marketing Campaign' },
    proposalSummary: { label: 'Proposal Summary', type: 'textarea', placeholder: 'Brief overview of the proposed solution...' },
    deliveryTimeline: { label: 'Delivery Timeline', type: 'text', placeholder: 'e.g., 6-8 weeks from approval' }
};

// Organization quick access templates
const quickAccessTemplates = [
    {
        id: 'quick-meeting',
        name: '📅 Quick Meeting Request',
        category: 'meeting',
        template: 'meeting-request',
        prefill: {
            meetingPurpose: 'Team sync and project update',
            duration: '30 minutes',
            location: 'Conference Room A'
        }
    },
    {
        id: 'quick-followup',
        name: '🔄 Project Follow-up',
        category: 'followup',
        template: 'general-followup',
        prefill: {
            timeFrame: 'last week'
        }
    },
    {
        id: 'quick-thank-you',
        name: '🙏 Thank You Note',
        category: 'thankyou',
        template: 'general-thanks',
        prefill: {
            futureCollaboration: 'I look forward to working together again'
        }
    },
    {
        id: 'quick-apology',
        name: '⚠️ Delay Notification',
        category: 'apology',
        template: 'delay-apology',
        prefill: {
            compensation: 'I will provide regular updates on progress'
        }
    }
];

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { organizationalTemplates, orgFieldConfigs, quickAccessTemplates };
} else {
    window.organizationalTemplates = organizationalTemplates;
    window.orgFieldConfigs = orgFieldConfigs;
    window.quickAccessTemplates = quickAccessTemplates;
} 