import { motion } from "framer-motion";
import { CheckCircle, Users, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '2019', value: 30 },
  { name: '2020', value: 45 },
  { name: '2021', value: 65 },
  { name: '2022', value: 90 },
  { name: '2023', value: 120 },
  { name: '2024', value: 170 },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            About <span className="text-primary">ACE</span> Technologies
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground leading-relaxed"
          >
            We are a team of visionaries, developers, and strategists committed to shaping the future of digital innovation.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { label: "Years Experience", value: "10+", icon: Award },
            { label: "Projects Delivered", value: "500+", icon: CheckCircle },
            { label: "Team Members", value: "50+", icon: Users },
            { label: "Client Satisfaction", value: "99%", icon: Zap },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                At ACE Technologies, we believe that technology should be an enabler, not a barrier. Our mission is to simplify the complex and deliver solutions that drive real business value.
              </p>
              <p>
                Founded in 2015, we have grown from a small studio to a full-service digital agency, partnering with startups and Fortune 500 companies alike to solve their toughest challenges.
              </p>
            </div>
          </motion.div>
          
          {/* Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-3xl overflow-hidden bg-card border border-border p-6 shadow-lg"
          >
             <h3 className="text-lg font-semibold mb-4 text-center">Our Growth Trajectory</h3>
             <ResponsiveContainer width="100%" height="90%">
               <AreaChart
                 data={data}
                 margin={{
                   top: 10,
                   right: 30,
                   left: 0,
                   bottom: 0,
                   }}
               >
                 <defs>
                   <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#0d3fbf" stopOpacity={0.8}/>
                     <stop offset="95%" stopColor="#0d3fbf" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                 <Tooltip 
                   contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                   itemStyle={{ color: 'hsl(var(--primary))' }}
                 />
                 <Area type="monotone" dataKey="value" stroke="#0d3fbf" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
               </AreaChart>
             </ResponsiveContainer>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="text-center bg-primary/5 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Ready to build something amazing together? Let's discuss your next project.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
