
import os

file_path = r"d:\maacchandigarh.com\Full Website\Pages\3d_animation\Game\adidg-plus.html"

new_tools_content = """                <section class="tools-section">
                    <h2 class="section-title">Software Covered</h2>
                    <p class="text-muted-custom">Master the industry's most powerful tools.</p>

                    <div class="tools-grid">
                        <div class="tool-card"><img src="../../../media/Logos and Icons/autodesk-3ds-max.png" alt="3ds Max"><span>Autodesk 3ds Max</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/autodesk-maya.png" alt="Maya"><span>Autodesk Maya</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-substance-3d-painter.png" alt="Substance Painter"><span>Adobe Substance 3D Painter</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-photoshop.png" alt="Photoshop"><span>Adobe Photoshop</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/ureal-engine.png" alt="Unity"><span>Unity</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-illustrator.png" alt="Illustrator"><span>Adobe Illustrator</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/zbrush.png" alt="ZBrush"><span>Maxon ZBrush</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/marvellous-designer.png" alt="Marvelous Designer"><span>Marvelous Designer</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/ureal-engine.png" alt="Unreal Engine"><span>Unreal Engine</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/quixel-mixer.png" alt="Quixel Mixer"><span>Quixel Mixer</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-stager.png" alt="Substance Stager"><span>Adobe Substance 3D Stager</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-sampler.png" alt="Substance Sampler"><span>Adobe Substance 3D Sampler</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/autodesk-maya.png" alt="Motion Builder"><span>Autodesk Motion Builder</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-premiere.png" alt="Premiere"><span>Adobe Premiere</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-audition.png" alt="Audition"><span>Adobe Audition</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-after-effects.png" alt="Animate"><span>Adobe Animate</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/chatgpt.png" alt="ChatGPT"><span>ChatGPT</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/deepseek.png" alt="Deepseek"><span>Deepseek</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/Leonardo-AI-D9eko275.jpeg" alt="Leonardo AI"><span>Leonardo AI</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/midjourney-C3mhAB-m.png" alt="Midjourney"><span>Midjourney</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/sora-B3dlO53f.jpg" alt="Sora"><span>Sora</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/runway-ml.png" alt="Runway ML"><span>Runway ML</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/eleven-labs.png" alt="ElevenLabs"><span>ElevenLabs</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/suno-ai.png" alt="Suno AI"><span>Suno AI</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/descript.png" alt="Descript"><span>Descript</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/Comfy-UI-dbaRb9gV.jpg" alt="Comfy UI"><span>Comfy UI</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/adobe-firefly-seeklogo-BVaxDy05.png" alt="Firefly"><span>Adobe Firefly</span></div>
                        <div class="tool-card"><img src="../../../media/Logos and Icons/canva-ai-tools.png" alt="Canva AI Tools"><span>Canva AI Tools</span></div>
                        
                        <div class="tool-card"><img src="../../../media/Logos and Icons/ureal-engine.png" alt="MetaHuman"><span>MetaHuman</span></div>
                    </div>
                </section>
"""

new_careers_content = """                <section class="careers-section">
                    <h2 class="section-title">Career Opportunities</h2>
                    <p class="text-muted-custom">Launch your career in Gaming, Metaverse & 3D Design.</p>

                    <div class="careers-grid">
                        <div class="career-card"><img src="../../../media/Images/c1-BheE6MYf.jpeg" alt="Game Artist"><div class="career-overlay"><h4>Game Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c2-DUJGHpi0.jpeg" alt="Game Designer"><div class="career-overlay"><h4>Game Designer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c6-BTqyf6Kb.jpeg" alt="3D Asset Artist"><div class="career-overlay"><h4>3D Asset Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/environment-artist.jpeg" alt="Game Level Designer"><div class="career-overlay"><h4>Game Level Designer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/g10-BldpJmdW.jpeg" alt="Game Animator"><div class="career-overlay"><h4>Game Animator</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c3-BYiieNGo.jpeg" alt="Technical Artist"><div class="career-overlay"><h4>Technical Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/environment-artist.jpeg" alt="Environment Artist"><div class="career-overlay"><h4>Environment Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c1-BheE6MYf.jpeg" alt="3D Artist (AR/VR)"><div class="career-overlay"><h4>3D Artist (AR/VR)</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c13-CpCjvQFG.jpeg" alt="Game UI/UX Designer"><div class="career-overlay"><h4>Game UI/UX Designer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/hero-character.jpeg" alt="Game Character Artist"><div class="career-overlay"><h4>Game Character Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c1-BheE6MYf.jpeg" alt="3D Generalist"><div class="career-overlay"><h4>3D Generalist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/digital-overlord-cyborg-hacking-with-hightech-precision_1198274-22175.avif" alt="VAD Artist"><div class="career-overlay"><h4>VAD Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c2-DUJGHpi0.jpeg" alt="3D Visualiser"><div class="career-overlay"><h4>3D Visualiser</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/subhero-0NnQuSZ5.jpeg" alt="Pre-Viz Artist"><div class="career-overlay"><h4>Pre-Viz Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/product-modeling.jpeg" alt="3D Modeler"><div class="career-overlay"><h4>3D Modeler</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c6-BTqyf6Kb.jpeg" alt="Modeling/Texturing Artist"><div class="career-overlay"><h4>Modeling/Texturing Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/lighting-artist.jpeg" alt="Lighting Artist"><div class="career-overlay"><h4>Lighting Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/rigging-artist.png" alt="Rigging Artist"><div class="career-overlay"><h4>Rigging Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/g10-BldpJmdW.jpeg" alt="Interactive Product Demo Artist"><div class="career-overlay"><h4>Interactive Product Demo Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/wL1.jpg" alt="Render Wrangler"><div class="career-overlay"><h4>Render Wrangler</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/layout-artist.jpeg" alt="Layout Artist"><div class="career-overlay"><h4>Layout Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/cop4-BdtbvN21.jpeg" alt="Virtual Production Developer"><div class="career-overlay"><h4>Virtual Production Developer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/product-modeling.jpeg" alt="3D Modeling Artist"><div class="career-overlay"><h4>3D Modeling Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/g10-BldpJmdW.jpeg" alt="Animator"><div class="career-overlay"><h4>Animator</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/environment-artist.jpeg" alt="3D VR Background Artist"><div class="career-overlay"><h4>3D VR Background Artist</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c3-BYiieNGo.jpeg" alt="3D VR Developer"><div class="career-overlay"><h4>3D VR Developer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/ce1-CCs8YEWh.jpeg" alt="AR Unity Developer"><div class="career-overlay"><h4>AR Unity Developer</h4></div></div>
                        <div class="career-card"><img src="../../../media/Images/c6-BTqyf6Kb.jpeg" alt="Game Asset Creator"><div class="career-overlay"><h4>Game Asset Creator</h4></div></div>
                    </div>
                </section>
"""

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace Tools Section
tools_start_marker = '<!-- Tools Section -->'
careers_start_marker = '<!-- Career Paths Section -->'
why_choose_us_marker = '<!-- Why Choose Us Section -->'

# Find indices
tools_start_idx = content.find(tools_start_marker)
careers_start_idx = content.find(careers_start_marker)
why_choose_us_idx = content.find(why_choose_us_marker)

if tools_start_idx != -1 and careers_start_idx != -1:
    # Construct new content, preserving everything before tools section and after careers section
    # Wait, I want to replace Tools section AND Career path section.
    
    pre_tools = content[:tools_start_idx]
    
    # We will assume Tools Section ends right before Career Paths Section starts (minus some whitespace maybe)
    
    # Actually, let's just construct the whole middle block
    
    post_careers = content[why_choose_us_idx:]
    
    # Combine
    new_full_content = pre_tools + "<!-- Tools Section -->\n" + new_tools_content + "\n                <!-- Career Paths Section -->\n" + new_careers_content + "\n                " + post_careers
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_full_content)
    print("Successfully updated tools and careers sections.")
else:
    print("Could not find section markers.")
