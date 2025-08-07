/**
 * Resume Builder Widget
 * Easy integration for any website
 * Version: 1.0.0
 */

(function(window, document) {
    'use strict';

    // Widget configuration
    const ResumeBuilderWidget = {
        version: '1.0.0',
        baseUrl: '', // Will be auto-detected or can be set manually
        
        // Default configuration
        defaults: {
            container: 'body',
            type: 'button', // 'button', 'embed', 'modal'
            width: '100%',
            height: '600px',
            buttonText: '📄 Create Professional Resume',
            buttonStyle: {
                background: 'linear-gradient(135deg, #9333ea, #4f46e5)',
                color: 'white',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block',
                transition: 'all 0.3s ease'
            },
            modalStyle: {
                position: 'fixed',
                top: '0',
                left: '0',
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                zIndex: '9999',
                display: 'none'
            },
            theme: 'purple' // 'purple', 'blue', 'green', 'orange'
        },

        // Auto-detect base URL
        init: function(options) {
            this.config = Object.assign({}, this.defaults, options);
            this.detectBaseUrl();
            this.render();
            this.attachEvents();
        },

        // Detect the base URL from script tag
        detectBaseUrl: function() {
            if (!this.config.baseUrl) {
                const scripts = document.getElementsByTagName('script');
                for (let script of scripts) {
                    if (script.src.includes('resume-widget.js')) {
                        this.baseUrl = script.src.replace('/resume-widget.js', '');
                        break;
                    }
                }
            } else {
                this.baseUrl = this.config.baseUrl;
            }
        },

        // Render the widget
        render: function() {
            const container = document.querySelector(this.config.container);
            
            switch (this.config.type) {
                case 'button':
                    this.renderButton(container);
                    break;
                case 'embed':
                    this.renderEmbed(container);
                    break;
                case 'modal':
                    this.renderModal(container);
                    break;
                default:
                    this.renderButton(container);
            }
        },

        // Render button widget
        renderButton: function(container) {
            const button = document.createElement('a');
            button.href = this.baseUrl + '/resume-builder.html';
            button.target = '_blank';
            button.textContent = this.config.buttonText;
            button.className = 'resume-builder-btn';
            
            // Apply styles
            Object.assign(button.style, this.config.buttonStyle);
            
            // Add hover effects
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.boxShadow = '0 5px 15px rgba(147, 51, 234, 0.4)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
            });
            
            container.appendChild(button);
        },

        // Render embedded widget
        renderEmbed: function(container) {
            const wrapper = document.createElement('div');
            wrapper.className = 'resume-builder-embed';
            wrapper.style.width = this.config.width;
            wrapper.style.height = this.config.height;
            wrapper.style.borderRadius = '12px';
            wrapper.style.overflow = 'hidden';
            wrapper.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            wrapper.style.transition = 'transform 0.3s ease';
            
            const iframe = document.createElement('iframe');
            iframe.src = this.baseUrl + '/resume-builder.html';
            iframe.width = '100%';
            iframe.height = '100%';
            iframe.frameBorder = '0';
            iframe.style.border = 'none';
            
            wrapper.appendChild(iframe);
            container.appendChild(wrapper);
            
            // Add hover effect
            wrapper.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            wrapper.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        },

        // Render modal widget
        renderModal: function(container) {
            // Create trigger button
            const button = document.createElement('button');
            button.textContent = this.config.buttonText;
            button.className = 'resume-builder-modal-btn';
            Object.assign(button.style, this.config.buttonStyle);
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'resume-builder-modal';
            Object.assign(modal.style, this.config.modalStyle);
            
            const modalContent = document.createElement('div');
            modalContent.style.position = 'relative';
            modalContent.style.margin = '2% auto';
            modalContent.style.width = '95%';
            modalContent.style.maxWidth = '1200px';
            modalContent.style.height = '90%';
            modalContent.style.background = 'white';
            modalContent.style.borderRadius = '12px';
            modalContent.style.overflow = 'hidden';
            
            const closeButton = document.createElement('button');
            closeButton.innerHTML = '&times;';
            closeButton.style.position = 'absolute';
            closeButton.style.top = '10px';
            closeButton.style.right = '15px';
            closeButton.style.background = 'none';
            closeButton.style.border = 'none';
            closeButton.style.fontSize = '28px';
            closeButton.style.cursor = 'pointer';
            closeButton.style.zIndex = '10001';
            closeButton.style.color = '#666';
            
            const iframe = document.createElement('iframe');
            iframe.src = this.baseUrl + '/resume-builder.html';
            iframe.width = '100%';
            iframe.height = '100%';
            iframe.frameBorder = '0';
            iframe.style.border = 'none';
            
            modalContent.appendChild(closeButton);
            modalContent.appendChild(iframe);
            modal.appendChild(modalContent);
            
            container.appendChild(button);
            document.body.appendChild(modal);
            
            // Store references
            this.modal = modal;
            this.modalButton = button;
        },

        // Attach event listeners
        attachEvents: function() {
            if (this.config.type === 'modal') {
                // Open modal
                this.modalButton.addEventListener('click', () => {
                    this.modal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                });
                
                // Close modal
                this.modal.querySelector('button').addEventListener('click', () => {
                    this.closeModal();
                });
                
                // Close on outside click
                this.modal.addEventListener('click', (e) => {
                    if (e.target === this.modal) {
                        this.closeModal();
                    }
                });
                
                // Close on escape key
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && this.modal.style.display === 'block') {
                        this.closeModal();
                    }
                });
            }
        },

        // Close modal
        closeModal: function() {
            this.modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        },

        // Public methods
        open: function() {
            if (this.config.type === 'modal') {
                this.modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        },

        close: function() {
            if (this.config.type === 'modal') {
                this.closeModal();
            }
        }
    };

    // Auto-initialize if data-auto-init is present
    document.addEventListener('DOMContentLoaded', function() {
        const script = document.querySelector('script[src*="resume-widget.js"]');
        if (script && script.getAttribute('data-auto-init') === 'true') {
            const config = {};
            
            // Read configuration from data attributes
            if (script.getAttribute('data-container')) {
                config.container = script.getAttribute('data-container');
            }
            if (script.getAttribute('data-type')) {
                config.type = script.getAttribute('data-type');
            }
            if (script.getAttribute('data-button-text')) {
                config.buttonText = script.getAttribute('data-button-text');
            }
            if (script.getAttribute('data-width')) {
                config.width = script.getAttribute('data-width');
            }
            if (script.getAttribute('data-height')) {
                config.height = script.getAttribute('data-height');
            }
            
            ResumeBuilderWidget.init(config);
        }
    });

    // Expose to global scope
    window.ResumeBuilderWidget = ResumeBuilderWidget;
    window.ResumeBuilder = ResumeBuilderWidget; // Alias for convenience

})(window, document);

// CSS Injection for better styling
(function() {
    const css = `
        .resume-builder-btn:hover {
            text-decoration: none !important;
        }
        
        .resume-builder-embed {
            position: relative;
        }
        
        .resume-builder-modal {
            backdrop-filter: blur(5px);
        }
        
        @media (max-width: 768px) {
            .resume-builder-embed {
                height: 500px !important;
            }
            
            .resume-builder-modal > div {
                width: 98% !important;
                height: 95% !important;
                margin: 1% auto !important;
            }
            
            .resume-builder-btn {
                width: 100%;
                text-align: center;
                padding: 15px !important;
                font-size: 16px !important;
            }
        }
        
        @media (max-width: 480px) {
            .resume-builder-embed {
                height: 400px !important;
                margin: 10px;
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
})(); 