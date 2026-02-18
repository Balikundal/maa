
import os

file_path = r"d:\maacchandigarh.com\Full Website\Pages\3d_animation\Game\adidg-plus.html"

new_why_choose_content = """                <!-- Why Choose Us Section -->
                <section class="reasons-section">
                    <p class="text-muted-custom mb-5">&rarr; Why Choose Us</p>
                    <h2 class="section-title">Why choose ADIDG Plus?</h2>
                    <p class="text-gray-custom mb-30">A holistic approach to Gaming, Metaverse & 3D Design.</p>

                    <div class="reasons-list">
                        <div class="reason-card">
                            <div class="reason-icon"><i class="fas fa-gamepad"></i></div>
                            <div class="reason-content">
                                <h4>Gaming & Metaverse Focus</h4>
                                <p>Master the skills needed for the booming gaming and virtual production industries.</p>
                            </div>
                        </div>
                        <div class="reason-card">
                            <div class="reason-icon"><i class="fas fa-tools"></i></div>
                            <div class="reason-content">
                                <h4>Industry-Standard Tools</h4>
                                <p>Learn Unity, Unreal Engine, Autodesk Maya, and cutting-edge AI tools.</p>
                            </div>
                        </div>
                        <div class="reason-card">
                            <div class="reason-icon"><i class="fas fa-briefcase"></i></div>
                            <div class="reason-content">
                                <h4>Career & Creator X</h4>
                                <p>Get job-ready with Career X and learn to freelance with Creator X.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- FAQ Section -->
                <section class="faq-section">
                     <h2 class="section-title">Frequently Asked Questions</h2>
                     <div class="faq-list">
                        <div class="faq-item">
                            <button class="faq-question">1. What is ADIDG Plus? <i class="fas fa-plus"></i></button>
                            <div class="faq-answer">
                                <p>ADIDG Plus is an advanced program focusing on Gaming, Metaverse, and 3D Design, preparing you for careers in the gaming and interactive media industry.</p>
                            </div>
                        </div>
                        <div class="faq-item">
                            <button class="faq-question">2. Who is this course for? <i class="fas fa-plus"></i></button>
                            <div class="faq-answer">
                                <p>This course is ideal for 10+2 students, graduates, and creative individuals passionate about gaming, 3D art, and technology.</p>
                            </div>
                        </div>
                        <div class="faq-item">
                            <button class="faq-question">3. What job roles can I apply for? <i class="fas fa-plus"></i></button>
                            <div class="faq-answer">
                                <p>You can apply for roles like Game Artist, Game Designer, Level Designer, 3D Asset Artist, Technical Artist, and more.</p>
                            </div>
                        </div>
                        <div class="faq-item">
                            <button class="faq-question">4. Do I need prior experience? <i class="fas fa-plus"></i></button>
                            <div class="faq-answer">
                                <p>No prior experience is required. The course starts from the fundamentals and builds up to advanced concepts.</p>
                            </div>
                        </div>
                     </div>
                </section>
"""

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Marker for Why Choose Us
marker = '<!-- Why Choose Us Section -->'

# Find index
idx = content.find(marker)

if idx != -1:
    # We want to replace everything from Why Choose Us... to the end of the content column.
    # The content column ends with </div> <!-- End content-column -->
    # We need to find that closing div.
    
    end_marker = '</div> <!-- End content-column -->'
    end_idx = content.find(end_marker)
    
    if end_idx != -1:
        new_full_content = content[:idx] + new_why_choose_content + "\n                " + content[end_idx:]
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_full_content)
        print("Successfully updated Why Choose Us and FAQ sections.")
    else:
        print("Could not find end content column marker.")

else:
    print("Could not find Why Choose Us marker.")
