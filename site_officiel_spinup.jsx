import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function SpinupWebsite() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          SPINUP
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl text-gray-300 mb-8">
          Management de DJs, organisation d’événements et développement de labels électroniques.
        </p>
        <Button className="rounded-2xl px-8 py-6 text-lg">Demande de booking</Button>
      </section>

      {/* BUSINESS MODEL */}
      <section className="px-6 py-20 bg-zinc-950">
        <h2 className="text-3xl font-semibold text-center mb-12">Notre activité</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["Management DJ", "Événementiel", "Label & développement"].map((service) => (
            <Card key={service} className="bg-zinc-900 border-none rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-gray-400">
                  SPINUP structure, développe et monétise des projets musicaux électroniques avec une vision long terme.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ARTIST PAGE */}
      <section className="px-6 py-20">
        <h2 className="text-3xl font-semibold text-center mb-12">Artiste</h2>
        <div className="max-w-4xl mx-auto bg-zinc-900 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">DJ Tinmar</h3>
          <p className="text-gray-400 mb-4">Électro · Minimal · Tech House – Paris</p>
          <p className="text-gray-300 mb-6">
            DJ Tinmar développe une identité sonore puissante, orientée clubs et festivals, accompagné par SPINUP sur la stratégie, le booking et la croissance.
          </p>
          <Button className="rounded-2xl">Télécharger le press kit</Button>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="px-6 py-20 bg-zinc-950">
        <h2 className="text-3xl font-semibold text-center mb-12">Contact professionnel</h2>
        <form className="max-w-xl mx-auto flex flex-col gap-4">
          <input placeholder="Nom" className="p-3 rounded-xl bg-black border border-zinc-800" />
          <input placeholder="Email" className="p-3 rounded-xl bg-black border border-zinc-800" />
          <textarea placeholder="Message (booking, partenariat…)" className="p-3 rounded-xl bg-black border border-zinc-800" />
          <Button className="rounded-2xl mt-4">Envoyer</Button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} SPINUP – Management & événements musicaux
      </footer>
    </div>
  );
}
