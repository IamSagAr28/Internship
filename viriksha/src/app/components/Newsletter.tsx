import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary via-primary to-secondary p-12 md:p-16 rounded-3xl text-center text-primary-foreground relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8" />
            </div>
            
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Join Our Community
            </h2>
            <p className="text-lg md:text-xl opacity-95 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive offers, organic farming tips, 
              and updates on new products.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-primary rounded-lg hover:bg-white/90 transition-all flex items-center justify-center gap-2 group"
                  style={{ fontWeight: 600 }}
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <p className="mt-4 text-sm opacity-75">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
