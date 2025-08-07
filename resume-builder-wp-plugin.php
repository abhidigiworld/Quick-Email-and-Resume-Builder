<?php
/**
 * Plugin Name: Resume & Email Builder
 * Plugin URI: https://yoursite.com
 * Description: Professional Resume Builder and Email Generator for your website. Easy integration with shortcodes and widgets.
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL v2 or later
 * Text Domain: resume-builder
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

class ResumeBuilderPlugin {
    
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_scripts'));
        add_shortcode('resume_builder', array($this, 'resume_builder_shortcode'));
        add_shortcode('email_generator', array($this, 'email_generator_shortcode'));
        add_action('widgets_init', array($this, 'register_widgets'));
        
        // Admin menu
        add_action('admin_menu', array($this, 'admin_menu'));
        add_action('admin_init', array($this, 'admin_init'));
    }
    
    public function init() {
        // Plugin initialization
    }
    
    public function enqueue_scripts() {
        wp_enqueue_style('resume-builder-style', plugin_dir_url(__FILE__) . 'resume-styles.css');
        wp_enqueue_script('resume-builder-widget', plugin_dir_url(__FILE__) . 'resume-widget.js', array(), '1.0.0', true);
    }
    
    /**
     * Resume Builder Shortcode
     * Usage: [resume_builder type="button" text="Create Resume" height="600"]
     */
    public function resume_builder_shortcode($atts) {
        $atts = shortcode_atts(array(
            'type' => 'button',           // button, embed, modal
            'text' => 'Create Professional Resume',
            'height' => '600',
            'width' => '100%',
            'target' => '_blank'
        ), $atts);
        
        $plugin_url = plugin_dir_url(__FILE__);
        
        switch ($atts['type']) {
            case 'embed':
                return sprintf(
                    '<div class="resume-builder-embed" style="width: %s; height: %spx; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
                        <iframe src="%sresume-builder.html" width="100%%" height="100%%" frameborder="0" style="border: none;"></iframe>
                    </div>',
                    esc_attr($atts['width']),
                    esc_attr($atts['height']),
                    esc_url($plugin_url)
                );
                
            case 'modal':
                $modal_id = 'resume-modal-' . uniqid();
                return sprintf(
                    '<button onclick="document.getElementById(\'%s\').style.display=\'block\'" 
                            style="background: linear-gradient(135deg, #9333ea, #4f46e5); color: white; padding: 12px 24px; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
                        %s
                    </button>
                    <div id="%s" style="display: none; position: fixed; z-index: 9999; left: 0; top: 0; width: 100%%; height: 100%%; background: rgba(0,0,0,0.8);" onclick="if(event.target===this) this.style.display=\'none\'">
                        <div style="position: relative; margin: 2%% auto; width: 95%%; max-width: 1200px; height: 90%%; background: white; border-radius: 12px; overflow: hidden;">
                            <button onclick="document.getElementById(\'%s\').style.display=\'none\'" style="position: absolute; top: 10px; right: 15px; background: none; border: none; font-size: 28px; cursor: pointer; z-index: 10001;">&times;</button>
                            <iframe src="%sresume-builder.html" width="100%%" height="100%%" frameborder="0"></iframe>
                        </div>
                    </div>',
                    esc_attr($modal_id),
                    esc_html($atts['text']),
                    esc_attr($modal_id),
                    esc_attr($modal_id),
                    esc_url($plugin_url)
                );
                
            default: // button
                return sprintf(
                    '<a href="%sresume-builder.html" target="%s" 
                       style="background: linear-gradient(135deg, #9333ea, #4f46e5); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; transition: all 0.3s ease;"
                       onmouseover="this.style.transform=\'scale(1.05)\'; this.style.boxShadow=\'0 5px 15px rgba(147, 51, 234, 0.4)\'"
                       onmouseout="this.style.transform=\'scale(1)\'; this.style.boxShadow=\'none\'">
                        %s
                    </a>',
                    esc_url($plugin_url),
                    esc_attr($atts['target']),
                    esc_html($atts['text'])
                );
        }
    }
    
    /**
     * Email Generator Shortcode
     * Usage: [email_generator type="button" text="Email Templates"]
     */
    public function email_generator_shortcode($atts) {
        $atts = shortcode_atts(array(
            'type' => 'button',
            'text' => 'Professional Email Templates',
            'height' => '600',
            'width' => '100%',
            'target' => '_blank'
        ), $atts);
        
        $plugin_url = plugin_dir_url(__FILE__);
        
        switch ($atts['type']) {
            case 'embed':
                return sprintf(
                    '<div class="email-generator-embed" style="width: %s; height: %spx; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
                        <iframe src="%sindex.html" width="100%%" height="100%%" frameborder="0" style="border: none;"></iframe>
                    </div>',
                    esc_attr($atts['width']),
                    esc_attr($atts['height']),
                    esc_url($plugin_url)
                );
                
            default: // button
                return sprintf(
                    '<a href="%sindex.html" target="%s" 
                       style="background: linear-gradient(135deg, #4f46e5, #9333ea); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; transition: all 0.3s ease;"
                       onmouseover="this.style.transform=\'scale(1.05)\'"
                       onmouseout="this.style.transform=\'scale(1)\'">
                        %s
                    </a>',
                    esc_url($plugin_url),
                    esc_attr($atts['target']),
                    esc_html($atts['text'])
                );
        }
    }
    
    /**
     * Register Widgets
     */
    public function register_widgets() {
        register_widget('Resume_Builder_Widget');
    }
    
    /**
     * Admin Menu
     */
    public function admin_menu() {
        add_options_page(
            'Resume Builder Settings',
            'Resume Builder',
            'manage_options',
            'resume-builder',
            array($this, 'admin_page')
        );
    }
    
    public function admin_init() {
        register_setting('resume_builder_settings', 'resume_builder_options');
        
        add_settings_section(
            'resume_builder_main',
            'Main Settings',
            array($this, 'settings_section_callback'),
            'resume-builder'
        );
        
        add_settings_field(
            'button_text',
            'Default Button Text',
            array($this, 'button_text_callback'),
            'resume-builder',
            'resume_builder_main'
        );
    }
    
    public function admin_page() {
        ?>
        <div class="wrap">
            <h1>Resume Builder Settings</h1>
            <form method="post" action="options.php">
                <?php
                settings_fields('resume_builder_settings');
                do_settings_sections('resume-builder');
                submit_button();
                ?>
            </form>
            
            <div style="margin-top: 30px; padding: 20px; background: #f9f9f9; border-radius: 8px;">
                <h2>Usage Examples</h2>
                <h3>Shortcodes:</h3>
                <code>[resume_builder]</code> - Simple button<br>
                <code>[resume_builder type="embed" height="700"]</code> - Embedded widget<br>
                <code>[resume_builder type="modal" text="Build Resume"]</code> - Modal popup<br>
                <code>[email_generator]</code> - Email templates button<br>
                <code>[email_generator type="embed"]</code> - Embedded email generator<br>
                
                <h3>PHP Code:</h3>
                <code>&lt;?php echo do_shortcode('[resume_builder type="button"]'); ?&gt;</code>
                
                <h3>Widget:</h3>
                <p>Go to Appearance → Widgets and add "Resume Builder Widget"</p>
            </div>
        </div>
        <?php
    }
    
    public function settings_section_callback() {
        echo '<p>Configure the default settings for the Resume Builder plugin.</p>';
    }
    
    public function button_text_callback() {
        $options = get_option('resume_builder_options');
        $value = isset($options['button_text']) ? $options['button_text'] : 'Create Professional Resume';
        echo '<input type="text" name="resume_builder_options[button_text]" value="' . esc_attr($value) . '" class="regular-text" />';
    }
}

/**
 * Widget Class
 */
class Resume_Builder_Widget extends WP_Widget {
    
    public function __construct() {
        parent::__construct(
            'resume_builder_widget',
            'Resume Builder',
            array('description' => 'Add a Resume Builder button or embed to your sidebar.')
        );
    }
    
    public function widget($args, $instance) {
        echo $args['before_widget'];
        
        if (!empty($instance['title'])) {
            echo $args['before_title'] . apply_filters('widget_title', $instance['title']) . $args['after_title'];
        }
        
        $type = !empty($instance['type']) ? $instance['type'] : 'button';
        $text = !empty($instance['text']) ? $instance['text'] : 'Create Professional Resume';
        $height = !empty($instance['height']) ? $instance['height'] : '600';
        
        echo do_shortcode("[resume_builder type=\"$type\" text=\"$text\" height=\"$height\"]");
        
        echo $args['after_widget'];
    }
    
    public function form($instance) {
        $title = !empty($instance['title']) ? $instance['title'] : '';
        $type = !empty($instance['type']) ? $instance['type'] : 'button';
        $text = !empty($instance['text']) ? $instance['text'] : 'Create Professional Resume';
        $height = !empty($instance['height']) ? $instance['height'] : '600';
        ?>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('title')); ?>">Title:</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('title')); ?>" name="<?php echo esc_attr($this->get_field_name('title')); ?>" type="text" value="<?php echo esc_attr($title); ?>">
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('type')); ?>">Type:</label>
            <select class="widefat" id="<?php echo esc_attr($this->get_field_id('type')); ?>" name="<?php echo esc_attr($this->get_field_name('type')); ?>">
                <option value="button" <?php selected($type, 'button'); ?>>Button</option>
                <option value="embed" <?php selected($type, 'embed'); ?>>Embed</option>
                <option value="modal" <?php selected($type, 'modal'); ?>>Modal</option>
            </select>
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('text')); ?>">Button Text:</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('text')); ?>" name="<?php echo esc_attr($this->get_field_name('text')); ?>" type="text" value="<?php echo esc_attr($text); ?>">
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('height')); ?>">Height (for embed):</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('height')); ?>" name="<?php echo esc_attr($this->get_field_name('height')); ?>" type="text" value="<?php echo esc_attr($height); ?>">
        </p>
        <?php
    }
    
    public function update($new_instance, $old_instance) {
        $instance = array();
        $instance['title'] = (!empty($new_instance['title'])) ? strip_tags($new_instance['title']) : '';
        $instance['type'] = (!empty($new_instance['type'])) ? strip_tags($new_instance['type']) : 'button';
        $instance['text'] = (!empty($new_instance['text'])) ? strip_tags($new_instance['text']) : 'Create Professional Resume';
        $instance['height'] = (!empty($new_instance['height'])) ? strip_tags($new_instance['height']) : '600';
        return $instance;
    }
}

// Initialize the plugin
new ResumeBuilderPlugin();

/**
 * Activation Hook
 */
register_activation_hook(__FILE__, function() {
    // Create upload directory for resumes if needed
    $upload_dir = wp_upload_dir();
    $resume_dir = $upload_dir['basedir'] . '/resume-builder';
    if (!file_exists($resume_dir)) {
        wp_mkdir_p($resume_dir);
    }
});

/**
 * Deactivation Hook
 */
register_deactivation_hook(__FILE__, function() {
    // Clean up if needed
});
?> 