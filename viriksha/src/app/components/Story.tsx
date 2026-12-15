import { ImageWithFallback } from './figma/ImageWithFallback';

export function Story() {
  return (
    <section id="story" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1597816760638-406d7271105c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwZmFybXxlbnwxfHx8fDE3NzEwODc4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Coffee plantation"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-card p-8 rounded-2xl shadow-xl border border-border hidden lg:block">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl text-primary mb-1" style={{ fontWeight: 700 }}>15+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl text-primary mb-1" style={{ fontWeight: 700 }}>500+</div>
                  <div className="text-sm text-muted-foreground">Happy Farmers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <div className="inline-block mb-4 px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
              <span className="text-accent" style={{ fontWeight: 600 }}>Our Journey</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl mb-6 tracking-tight" style={{ fontWeight: 700 }}>
              Rooted in Tradition,
              <br />
              <span className="text-primary">Growing for Tomorrow</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              For over 15 years, we've been committed to preserving the heritage of Rajamudi rice and 
              organic farming practices. Our journey began with a simple mission: to bring the authentic 
              taste of traditionally cultivated products to modern tables.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Working directly with local farmers, we ensure every grain of rice and every coffee bean 
              is grown with care, respect for the environment, and dedication to quality. Our sustainable 
              practices not only produce superior products but also support farming communities and 
              preserve biodiversity.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌾</span>
                </div>
                <div>
                  <h4 className="mb-1" style={{ fontWeight: 600 }}>Heritage Preservation</h4>
                  <p className="text-muted-foreground">
                    Protecting traditional farming methods and heirloom varieties for future generations
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🤝</span>
                </div>
                <div>
                  <h4 className="mb-1" style={{ fontWeight: 600 }}>Community Support</h4>
                  <p className="text-muted-foreground">
                    Fair trade practices ensuring farmers receive proper compensation for their work
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <h4 className="mb-1" style={{ fontWeight: 600 }}>Environmental Care</h4>
                  <p className="text-muted-foreground">
                    Sustainable practices that protect our planet and promote biodiversity
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
