import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, FileBadge, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader, SectionWrapper, fadeUpVariant } from './MotionPrimitives';

const PDF_CANDIDATES = [
  '/certificate.png.pdf',
  '/certificate.pdf',
  '/certificate.pdf.pdf',
];

const IMAGE_CANDIDATES = [
  '/certificate.png',
  '/certificate.png.png',
  '/certificate.jpg',
  '/certificate.jpg.jpg',
  '/certificate.jpeg',
];

export default function CertificationsSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    let active = true;
    const checkPdf = async () => {
      for (const url of PDF_CANDIDATES) {
        try {
          const res = await fetch(url, { method: 'GET' });
          const contentType = (res.headers.get('content-type') || '').toLowerCase();
          if (res.ok && contentType.includes('pdf')) {
            if (active) setPdfUrl(url);
            return;
          }
        } catch {
          // try next PDF candidate
        }
      }
    };
    checkPdf();
    return () => {
      active = false;
    };
  }, []);

  const activeImageUrl =
    !pdfUrl && imgIdx < IMAGE_CANDIDATES.length ? IMAGE_CANDIDATES[imgIdx] : null;
  const activeUrl = pdfUrl || activeImageUrl;

  return (
    <SectionWrapper
      id="certifications"
      className="bg-[#14243A]/25 border-y border-[#263A50]/60"
    >
      <SectionHeader
        eyebrow="Credentials"
        title="Certifications & Learning"
      />

      <div className="grid grid-cols-1 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <motion.div
            key={cert.title}
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-3xl p-6 sm:p-8 border border-[#263A50] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Details */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00B8D9]/15 border border-[#00B8D9]/40 text-[#00B8D9] text-xs font-mono">
                <Award className="w-3.5 h-3.5" />
                Verified Training Program
              </div>

              <h3 className="font-display text-2xl font-bold text-[#EAF2F8]">
                {cert.title}
              </h3>

              <p className="text-sm font-mono text-[#00B8D9]">{cert.issuer}</p>

              <p className="text-xs font-mono text-[#8BABC3]">
                15th June 2026 – 30th June 2026 (2 Weeks) • Under guidance of Mr. Tushar Khandelwal
              </p>

              <ul className="space-y-2.5 pt-1">
                {cert.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#8BABC3]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00B8D9] mt-1 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {activeUrl && (
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00B8D9] hover:bg-[#00B8D9]/90 text-[#0B1220] font-semibold text-xs sm:text-sm transition-all shadow-cyan-glow cursor-pointer"
                  >
                    <FileBadge className="w-4 h-4" />
                    View Certificate
                  </button>
                  <a
                    href={activeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1220] hover:bg-[#14243A] border border-[#263A50] hover:border-[#00B8D9]/60 text-[#EAF2F8] font-medium text-xs sm:text-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-[#00B8D9]" />
                    Open Original
                  </a>
                </div>
              )}
            </div>

            {/* Original Certificate Preview */}
            <div className="lg:col-span-6">
              {pdfUrl ? (
                <div
                  onClick={() => setPreviewOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setPreviewOpen(true);
                  }}
                  className="group relative rounded-2xl bg-[#0B1220] border border-[#263A50] hover:border-[#00B8D9] overflow-hidden cursor-pointer transition-all shadow-lg"
                >
                  <div className="px-3.5 py-2 bg-[#14243A]/80 border-b border-[#263A50] flex items-center justify-between text-[11px] font-mono text-[#8BABC3]">
                    <span>BharatCares × IBM</span>
                    <span className="text-[#00B8D9]">Click to Expand</span>
                  </div>
                  <div className="relative h-[260px] w-full bg-[#0B1220]">
                    <iframe
                      src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      title="BharatCares IBM Certificate of Training"
                      className="w-full h-full pointer-events-none"
                    />
                  </div>
                </div>
              ) : activeImageUrl ? (
                <div
                  onClick={() => setPreviewOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setPreviewOpen(true);
                  }}
                  className="group relative rounded-2xl bg-[#0B1220] border border-[#263A50] hover:border-[#00B8D9] overflow-hidden cursor-pointer transition-all shadow-lg"
                >
                  <div className="px-3.5 py-2 bg-[#14243A]/80 border-b border-[#263A50] flex items-center justify-between text-[11px] font-mono text-[#8BABC3]">
                    <span>BharatCares × IBM</span>
                    <span className="text-[#00B8D9]">Click to Expand</span>
                  </div>
                  <div className="relative w-full bg-[#0B1220] p-2">
                    <img
                      src={activeImageUrl}
                      alt="BharatCares IBM Certificate of Training"
                      onError={() => setImgIdx((idx) => idx + 1)}
                      className="w-full h-auto rounded-xl object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#0B1220] border border-dashed border-[#00B8D9]/45 p-6 text-center tech-grid-fine flex flex-col items-center justify-center min-h-[220px]">
                  <div className="p-3.5 rounded-2xl bg-[#14243A] border border-[#263A50] text-[#00B8D9] mb-3">
                    <FileBadge className="w-7 h-7" />
                  </div>
                  <p className="font-display font-semibold text-sm text-[#EAF2F8]">
                    Certificate Not Found
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#8BABC3]">
                    Place your file in <span className="text-[#00B8D9]">public/</span>
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Certificate Modal */}
      <AnimatePresence>
        {previewOpen && activeUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-[#111E30] border border-[#00B8D9]/50 shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#14243A] border-b border-[#263A50] flex items-center justify-between">
                <span className="font-display font-semibold text-sm sm:text-base text-[#EAF2F8]">
                  Certificate of Training — BharatCares &amp; IBM
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-lg bg-[#0B1220] border border-[#263A50] text-[#8BABC3] hover:text-[#EAF2F8] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="h-[80vh] w-full bg-[#0B1220] p-2 flex items-center justify-center overflow-auto">
                {pdfUrl ? (
                  <iframe
                    src={pdfUrl}
                    title="BharatCares IBM Certificate of Training"
                    className="w-full h-full rounded-xl"
                  />
                ) : (
                  <img
                    src={activeUrl}
                    alt="BharatCares IBM Certificate of Training"
                    className="max-w-full max-h-[75vh] rounded-xl object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
