import { motion } from 'motion/react';
import { VERBS } from './data';
import { VerbInfo } from './types';

export default function TheoryView() {
    const personLabels: Record<string, string> = {
    yo: 'Yo',
    tu: 'Tú',
    el: 'Él / Ella / Ud.',
    nosotros: 'Nosotros/as',
    vosotros: 'Vosotros/as',
    ellos: 'Ellos / Ellas / Uds.',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-12"
    >
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Ի՞նչ են անդրադարձ բայերը (Verbos Reflexivos)</h2>
        <p className="text-slate-600 leading-relaxed">
          Անդրադարձ բայերը ցույց են տալիս, որ գործողություն կատարողը և այդ գործողությունը կրողը նույն անձն է: Իսպաներենում դրանք վերջանում են <span className="font-mono font-bold text-blue-600">-se</span> մասնիկով անորոշ դերբայում (օրինակ՝ lavar<span className="text-blue-600 underline">se</span>):
        </p>
        <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <h3 className="font-semibold text-blue-900 mb-2">Անդրադարձ դերանունները:</h3>
          <ul className="grid grid-cols-2 gap-2 text-blue-800 font-medium">
            <li>Yo → <span className="text-blue-600">me</span></li>
            <li>Nosotros → <span className="text-blue-600">nos</span></li>
            <li>Tú → <span className="text-blue-600">te</span></li>
            <li>Vosotros → <span className="text-blue-600">os</span></li>
            <li>Él/Ella/Ud → <span className="text-blue-600">se</span></li>
            <li>Ellos/Ellas/Uds → <span className="text-blue-600">se</span></li>
          </ul>
        </div>
      </section>

      {Object.values(VERBS).map((verb: VerbInfo) => (
        <section key={verb.infinitive} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-800 p-6 text-white text-center">
            <h2 className="text-3xl font-bold tracking-tight uppercase">{verb.infinitive} / {verb.reflexive}</h2>
            <p className="mt-2 text-slate-300 italic">{verb.meaning} | {verb.reflexiveMeaning}</p>
          </div>
          
          <div className="p-6 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-slate-700 mb-4 border-b pb-2">Սովորական (Normal)</h3>
              <table className="w-full text-left">
                <tbody>
                  {Object.entries(verb.conjugation).map(([person, form]) => (
                    <tr key={person} className="border-b last:border-0 border-slate-50">
                      <td className="py-2 text-slate-400 text-sm w-1/2">{personLabels[person]}</td>
                      <td className="py-2 font-mono text-slate-800">{form}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-lg font-bold text-blue-700 mb-4 border-b pb-2">Անդրադարձ (Reflexivo)</h3>
              <table className="w-full text-left">
                <tbody>
                  {Object.entries(verb.reflexiveConjugation).map(([person, form]) => (
                    <tr key={person} className="border-b last:border-0 border-slate-50">
                      <td className="py-2 text-slate-400 text-sm w-1/2">{personLabels[person]}</td>
                      <td className="py-2 font-mono text-blue-600 font-bold">{form}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}
    </motion.div>
  );
}
