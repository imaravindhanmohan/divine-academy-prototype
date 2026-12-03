import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { notificationService } from '@/services';
import { Field, Input, Textarea } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';

export function ContactFormSection() {
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    notificationService.add(
      `New contact inquiry from ${form.name}`,
      'student'
    );

    setSent(true);

    setForm({
      name: '',
      email: '',
      phone: '',
      message: '',
    });

    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">
        Send Us a Message
      </h2>

      {sent && (
        <div className="glass-card rounded-xl p-4 mb-6 flex items-center gap-3 border border-green-800/40 bg-green-900/20 animate-slide-up">
          <CheckCircle2 className="text-green-400" size={24} />

          <p className="text-sm text-green-300">
            Your message has been sent! We'll get back to you soon.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-2xl p-6 flex flex-col gap-4"
      >
        <Field label="Your Name">
          <Input
            required
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            placeholder="Enter your name"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Email">
            <Input
              required
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              placeholder="you@example.com"
            />
          </Field>

          <Field label="Phone">
            <Input
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
              placeholder="+91 90000 00000"
            />
          </Field>
        </div>

        <Field label="Message">
          <Textarea
            required
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            placeholder="Tell us about your interest..."
            className="min-h-[120px]"
          />
        </Field>

        <Button type="submit" size="lg" className="w-full">
          <Send size={18} />
          Send Message
        </Button>
      </form>
    </div>
  );
}