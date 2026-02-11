import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Info, Heart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="border-b border-aideo-border bg-aideo-card py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-sans text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Des aides existent. Aidéo vous aide à les trouver.
          </h1>
          <p className="mt-4 text-lg text-aideo-muted">
            Pour les personnes âgées et les aidants : faites le point sur vos droits
            et les aides mobilisables en quelques minutes.
          </p>
          <div className="mt-8">
            <Link href="/faire-le-point">
              <Button size="lg" className="text-base">
                Faire le point gratuitement
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card className="border-aideo-border">
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="rounded-full bg-aideo-primary/10 p-3">
                  <Heart className="h-6 w-6 text-aideo-primary" />
                </div>
                <h3 className="mt-3 font-semibold text-gray-900">Gratuit</h3>
                <p className="mt-1 text-sm text-aideo-muted">
                  Le point sur vos droits ne vous coûte rien.
                </p>
              </CardContent>
            </Card>
            <Card className="border-aideo-border">
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="rounded-full bg-aideo-secondary/10 p-3">
                  <Lock className="h-6 w-6 text-aideo-secondary" />
                </div>
                <h3 className="mt-3 font-semibold text-gray-900">Données non conservées</h3>
                <p className="mt-1 text-sm text-aideo-muted">
                  Vos réponses ne sont pas stockées sans votre accord.
                </p>
              </CardContent>
            </Card>
            <Card className="border-aideo-border">
              <CardContent className="flex flex-col items-center pt-6 text-center">
                <div className="rounded-full bg-aideo-muted/20 p-3">
                  <Info className="h-6 w-6 text-aideo-muted" />
                </div>
                <h3 className="mt-3 font-semibold text-gray-900">Informations indicatives</h3>
                <p className="mt-1 text-sm text-aideo-muted">
                  L’éligibilité définitive relève des organismes compétents.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Disclaimer court */}
      <section className="border-t border-aideo-border bg-aideo-background py-8">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="flex items-start gap-2 text-sm text-aideo-muted">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-aideo-primary" />
            Aidéo fournit des informations indicatives basées sur les données publiques
            disponibles. L’éligibilité définitive et l’attribution relèvent des organismes
            compétents.{" "}
            <a href="/mentions-legales" className="text-aideo-primary hover:underline">
              Mentions légales
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
