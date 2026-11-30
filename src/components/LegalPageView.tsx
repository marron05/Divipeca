import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, Mail, MessageCircle, Globe } from 'lucide-react';
import { COMPANY_INFO } from '../data/divipecaData';

export type LegalDocType = 'privacidad' | 'terminos';

interface LegalPageViewProps {
  doc: LegalDocType;
  onBack: (targetAnchor?: string) => void;
  onSwitchDoc: (doc: LegalDocType) => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  doc,
  onBack,
  onSwitchDoc,
}) => {
  const isPrivacy = doc === 'privacidad';

  return (
    <section className="py-12 sm:py-16 bg-surface-warm min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb / Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => onBack()}
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-green hover:text-brand-green-hover bg-white border border-brand-green-muted hover:border-brand-green px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al sitio principal</span>
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs">
            <a
              href="/privacidad"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onSwitchDoc('privacidad');
                }
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition-colors ${
                isPrivacy
                  ? 'bg-brand-green text-white border-brand-green'
                  : 'bg-white text-ink-muted border-neutral-200 hover:text-brand-green hover:border-brand-green-muted'
              }`}
            >
              Política de privacidad
            </a>
            <a
              href="/terminos"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onSwitchDoc('terminos');
                }
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition-colors ${
                !isPrivacy
                  ? 'bg-brand-green text-white border-brand-green'
                  : 'bg-white text-ink-muted border-neutral-200 hover:text-brand-green hover:border-brand-green-muted'
              }`}
            >
              Términos de uso
            </a>
          </div>
        </div>

        {/* Legal Document Prose Card */}
        <article className="rounded-2xl bg-white border border-brand-green-muted/80 shadow-sm overflow-hidden">
          {/* Subtle tricolor top hairline */}
          <div className="grid grid-cols-3 h-[3px] w-full" aria-hidden="true">
            <span className="bg-brand-green" />
            <span className="bg-white" />
            <span className="bg-brand-red" />
          </div>

          <div className="p-6 sm:p-10">
            <header className="pb-6 mb-8 border-b border-brand-green-muted/60">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-green mb-2">
                {isPrivacy ? (
                  <ShieldCheck className="w-4 h-4 text-brand-green" />
                ) : (
                  <FileText className="w-4 h-4 text-brand-green" />
                )}
                <span>Información Legal · DIVIPECA</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink mb-2">
                {isPrivacy ? 'Política de privacidad' : 'Términos de uso del sitio web'}
              </h1>

              <p className="text-sm font-semibold text-ink">
                {COMPANY_INFO.legalName} ({COMPANY_INFO.name})
              </p>
              <p className="text-xs text-ink-muted mt-1">
                Última actualización: noviembre 2026
              </p>
            </header>

            {isPrivacy ? (
              <div className="space-y-6 text-sm text-ink-muted leading-relaxed">
                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    1. Responsable del tratamiento
                  </h2>
                  <p className="mb-3">
                    Distribuidora Vito y Peppe, C.A., operando bajo la marca comercial DIVIPECA.
                  </p>
                  <ul className="space-y-1.5 pl-4 list-disc text-ink-muted">
                    <li>
                      <strong className="text-ink">RIF:</strong> J-060038278
                    </li>
                    <li>
                      <strong className="text-ink">Dirección fiscal:</strong> Calle Los Pinos Sur c/c Calle Guamachal, Local Nro. 18, Urb. Guamachal, Valle de la Pascua, Estado Guárico, Zona Postal 2307, Venezuela
                    </li>
                    <li>
                      <strong className="text-ink">Correo de contacto:</strong>{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                      >
                        Info@divipeca.com.ve
                      </a>
                    </li>
                    <li>
                      <strong className="text-ink">WhatsApp comercial:</strong>{' '}
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                      >
                        +58 416-5480517
                      </a>
                    </li>
                    <li>
                      <strong className="text-ink">Sitio web:</strong>{' '}
                      <a
                        href="https://divipeca.com.ve"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                      >
                        https://divipeca.com.ve
                      </a>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    2. Ámbito
                  </h2>
                  <p>
                    Esta política describe el tratamiento de los datos personales que usted nos proporciona al usar el sitio web corporativo de DIVIPECA, al completar el formulario de contacto o solicitud de evaluación logística, o al comunicarse con nosotros por WhatsApp, correo u otros canales indicados en el sitio.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    3. Datos que podemos recoger
                  </h2>
                  <p className="mb-2">Según el medio de contacto, podemos tratar:</p>
                  <ul className="space-y-1.5 pl-5 list-disc mb-3">
                    <li>Nombre y cargo</li>
                    <li>Empresa o razón social</li>
                    <li>Teléfono / WhatsApp</li>
                    <li>Correo electrónico</li>
                    <li>Sede o estado de interés, volumen estimado y mensaje o requerimientos operativos</li>
                    <li>
                      Datos técnicos básicos de navegación (por ejemplo dirección IP, tipo de dispositivo o páginas visitadas), si el sitio utiliza herramientas de medición
                    </li>
                  </ul>
                  <p>
                    No solicitamos datos sensibles ni de menores de edad a través de este sitio.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    4. Finalidad
                  </h2>
                  <p className="mb-2">Los datos se utilizan para:</p>
                  <ul className="space-y-1.5 pl-5 list-disc mb-3">
                    <li>Responder solicitudes de información y evaluación de capacidad logística 3PL</li>
                    <li>Contactarle por correo, teléfono o WhatsApp en relación con su consulta</li>
                    <li>Mejorar el contenido y el funcionamiento del sitio web</li>
                    <li>Cumplir obligaciones legales o requerimientos de autoridad competente cuando corresponda</li>
                  </ul>
                  <p>
                    No utilizamos sus datos para vender bases de datos a terceros ni para publicidad de terceros no relacionados con DIVIPECA.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    5. Base del tratamiento
                  </h2>
                  <p>
                    El tratamiento se fundamenta en su solicitud de contacto o de información comercial y, cuando corresponda, en su consentimiento expreso al enviar el formulario o al marcar la casilla de aceptación de esta política, de conformidad con los principios de protección de la vida privada e información personal reconocidos en el ordenamiento jurídico venezolano.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    6. Conservación
                  </h2>
                  <p>
                    Conservaremos los datos el tiempo necesario para atender su solicitud y dar seguimiento comercial razonable, o el que exijan normas aplicables. Transcurrido ese plazo, podrán eliminarse o anonimizarse, salvo obligación legal de conservación.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    7. Destinatarios
                  </h2>
                  <p>
                    Los datos son tratados por el personal autorizado de Distribuidora Vito y Peppe, C.A. / DIVIPECA. Podrán acceder proveedores técnicos que hostean el sitio o el correo, solo en la medida necesaria para prestar el servicio y bajo deber de confidencialidad. No realizamos transferencias comerciales de sus datos a terceros ajenos a esa finalidad.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    8. Derechos
                  </h2>
                  <p>
                    Usted puede solicitar información sobre sus datos, su actualización, corrección o eliminación, o oponerse a un uso determinado, escribiendo a{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                    >
                      Info@divipeca.com.ve
                    </a>{' '}
                    e identificándose de forma razonable. Responderemos en un plazo prudencial.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    9. Seguridad
                  </h2>
                  <p>
                    Aplicamos medidas razonables de carácter técnico y organizativo para proteger los datos frente a acceso no autorizado, pérdida o uso indebido. Ningún sistema es 100 % invulnerable; le pedimos no enviar información confidencial innecesaria por formularios públicos.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    10. Enlaces y terceros
                  </h2>
                  <p>
                    El sitio puede enlazar a WhatsApp, YouTube u otros servicios de terceros. Esos servicios tienen sus propias políticas de privacidad, ajenas a DIVIPECA.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    11. Cookies y tecnologías similares
                  </h2>
                  <p>
                    Si el sitio utiliza cookies o herramientas de analítica, se emplean para medir el uso del sitio y mejorar la experiencia. Puede configurar su navegador para rechazar cookies. El uso continuado del sitio, cuando exista aviso de cookies, implica conocimiento de esta práctica.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    12. Cambios
                  </h2>
                  <p>
                    Podemos actualizar esta política. La fecha de «última actualización» indicará la versión vigente. El uso del sitio tras un cambio relevante implica el conocimiento de la nueva versión.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    13. Contacto
                  </h2>
                  <p>
                    Para ejercer derechos o consultas sobre privacidad:{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                    >
                      Info@divipeca.com.ve
                    </a>
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-6 text-sm text-ink-muted leading-relaxed">
                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    1. Aceptación
                  </h2>
                  <p>
                    Al acceder y utilizar el sitio web de DIVIPECA (incluida la versión en divipeca.com.ve y dominios de prueba asociados), usted acepta estos Términos de uso. Si no está de acuerdo, le pedimos no utilizar el sitio.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    2. Titular
                  </h2>
                  <p>
                    El sitio es operado por <strong className="text-ink">Distribuidora Vito y Peppe, C.A.</strong> (marca DIVIPECA), RIF <strong className="text-ink">J-060038278</strong>, con domicilio fiscal en Calle Los Pinos Sur c/c Calle Guamachal, Local Nro. 18, Urb. Guamachal, Valle de la Pascua, Guárico, ZP 2307, Venezuela.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    3. Objeto del sitio
                  </h2>
                  <p>
                    El sitio tiene carácter informativo y comercial sobre los servicios de operador logístico 3PL de DIVIPECA (almacenamiento, distribución, cobertura regional y canales de contacto). No constituye por sí solo un contrato de prestación de servicios.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    4. Información y proyecciones
                  </h2>
                  <p>
                    Las cifras, indicadores, capacidades de sede y el «Proyector mensual» u otras herramientas de estimación son <strong className="text-ink">orientativos</strong> y se basan en datos operativos de referencia. <strong className="text-ink">No representan una cotización formal, reserva de capacidad ni compromiso contractual.</strong> Cualquier condición de servicio se acordará por escrito entre las partes.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    5. Uso permitido
                  </h2>
                  <p>
                    Usted se compromete a utilizar el sitio de forma lícita, sin intentar vulnerar su seguridad, sin enviar contenido ilícito o engañoso por los formularios y sin usar los datos de contacto para spam o fines ajenos a una solicitud comercial legítima.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    6. Propiedad intelectual
                  </h2>
                  <p>
                    Textos, logotipos, diseño, fotografías, video institucional y demás contenidos del sitio son propiedad de Distribuidora Vito y Peppe, C.A. o se usan con autorización. Queda prohibida su reproducción o uso comercial no autorizado.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    7. Marcas de terceros
                  </h2>
                  <p>
                    Los nombres y logotipos de aliados comerciales que puedan aparecer se utilizan solo con fines identificativos de relaciones comerciales; los derechos sobre esas marcas corresponden a sus titulares.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    8. Formulario y comunicaciones
                  </h2>
                  <p>
                    Al enviar el formulario o contactarnos por WhatsApp/correo, usted declara que los datos son veraces y que está autorizado a facilitarlos. El tratamiento de esos datos se rige por la{' '}
                    <a
                      href="/privacidad"
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          onSwitchDoc('privacidad');
                        }
                      }}
                      className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                    >
                      Política de privacidad
                    </a>{' '}
                    del sitio.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    9. Disponibilidad
                  </h2>
                  <p>
                    No garantizamos que el sitio esté libre de interrupciones o errores. Podemos modificar, suspender o actualizar contenidos sin previo aviso.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    10. Limitación de responsabilidad
                  </h2>
                  <p>
                    En la máxima medida permitida por la ley aplicable, DIVIPECA no responde por daños derivados del uso o la imposibilidad de uso del sitio, ni por decisiones tomadas únicamente con base en información orientativa publicada en línea (incluido el proyector de capacidad).
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    11. Enlaces externos
                  </h2>
                  <p>
                    Los enlaces a terceros (por ejemplo YouTube o WhatsApp) se ofrecen para su comodidad. DIVIPECA no controla esos sitios ni sus prácticas.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    12. Ley aplicable
                  </h2>
                  <p>
                    Estos términos se rigen por las leyes de la República Bolivariana de Venezuela. Para controversias relacionadas con el uso del sitio, las partes se someten a los tribunales competentes según la normativa venezolana aplicable, sin perjuicio de normas imperativas de protección al consumidor cuando correspondan.
                  </p>
                </section>

                <section>
                  <h2 className="text-base sm:text-lg font-bold text-ink mb-2">
                    13. Contacto
                  </h2>
                  <p>
                    Consultas sobre estos términos:{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-brand-green font-semibold underline underline-offset-2 hover:text-brand-green-hover"
                    >
                      Info@divipeca.com.ve
                    </a>
                  </p>
                </section>
              </div>
            )}

            {/* Document Footer Actions */}
            <div className="mt-10 pt-6 border-t border-brand-green-muted/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-brand-green" />
                  {COMPANY_INFO.website}
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-brand-green transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-green" />
                  {COMPANY_INFO.email}
                </a>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-green transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-brand-green" />
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </div>

              <button
                type="button"
                onClick={() => onBack('#contacto')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-brand-green hover:bg-brand-green-hover rounded-lg transition-colors cursor-pointer"
              >
                <span>Ir a Contacto Ejecutivo</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
