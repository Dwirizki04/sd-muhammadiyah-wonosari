"use client";

import { motion } from 'framer-motion';

const INDENT_SPMB_URL = 'https://spmb.sdmuhwonosari.sch.id/';
const WA_ADMIN_URL =
  'https://wa.me/6285226443646?text=' +
  encodeURIComponent(
    "Assalamu'alaikum Admin SD Muhammadiyah Wonosari, saya ingin bertanya informasi seputar Indent SPMB."
  );

const ALUR_STEPS = [
  {
    step: '01',
    icon: 'fa-globe',
    title: 'Buka Portal Indent SPMB',
    desc: 'Klik tombol menuju portal resmi spmb.sdmuhwonosari.sch.id untuk memulai pendaftaran.',
  },
  {
    step: '02',
    icon: 'fa-file-signature',
    title: 'Lengkapi Formulir & Berkas',
    desc: 'Isi data calon peserta didik serta unggah dokumen persyaratan yang diminta di portal.',
  },
  {
    step: '03',
    icon: 'fa-check-circle',
    title: 'Pantau Status Verifikasi',
    desc: 'Cek status pendaftaran dan pengumuman hasil seleksi langsung melalui portal Indent SPMB.',
  },
];

const KEUNGGULAN = [
  {
    icon: 'fa-mosque',
    title: 'Karakter Islami',
    desc: 'Pembiasaan ibadah, tahfidz, dan akhlakul karimah dalam keseharian siswa.',
  },
  {
    icon: 'fa-book-reader',
    title: 'Akademik & Literasi',
    desc: 'Pembelajaran aktif, literasi numerasi, dan penguatan teknologi sejak dini.',
  },
  {
    icon: 'fa-award',
    title: 'Bakat & Prestasi',
    desc: 'Beragam ekstrakurikuler mulai dari seni, olahraga, hingga kepanduan Hizbul Wathan.',
  },
];

export default function PPDB() {
  return (
    <div className="main-wrapper" style={{ background: '#f4f7f5' }}>
      {/* 1. HERO SECTION */}
      <section
        className="hero-section"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('/images/foto sekolah.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '500px',
          marginTop: '-80px',
          paddingTop: '140px',
          paddingBottom: '110px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          className="container"
          style={{ position: 'relative', zIndex: 2, textAlign: 'center', color: '#ffffff' }}
        >
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 18px',
              borderRadius: '999px',
              background: 'rgba(212, 175, 55, 0.18)',
              border: '1px solid rgba(212, 175, 55, 0.55)',
              color: '#fde68a',
              fontSize: '0.88rem',
              fontWeight: 600,
              letterSpacing: '0.03em',
              marginBottom: '18px',
            }}
          >
            <i className="fas fa-star"></i>
            Indent Sistem Penerimaan Murid Baru
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="school-name"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.1rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '14px',
            }}
          >
            Indent SPMB
            <span style={{ display: 'block', color: '#fde68a', fontSize: '0.72em', marginTop: '6px' }}>
              SD Muhammadiyah Wonosari
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            style={{
              fontSize: '1.08rem',
              opacity: 0.92,
              maxWidth: '650px',
              margin: '0 auto 28px',
              lineHeight: 1.7,
            }}
          >
            Amankan kursi putra-putri Anda lebih awal. Seluruh proses pendaftaran, informasi jalur,
            dan pengecekan status kini terpusat di portal khusus Indent SPMB kami.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              justifyContent: 'center',
            }}
          >
            <a
              href={INDENT_SPMB_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'linear-gradient(135deg, #d4af37 0%, #eab308 100%)',
                color: '#144214',
                padding: '15px 30px',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '1.02rem',
                textDecoration: 'none',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.28)',
              }}
            >
              Buka Portal Indent SPMB
              <i className="fas fa-arrow-right"></i>
            </a>

            <a
              href={WA_ADMIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '9px',
                background: 'rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                padding: '15px 26px',
                borderRadius: '14px',
                fontWeight: 600,
                fontSize: '1rem',
                textDecoration: 'none',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <i className="fab fa-whatsapp" style={{ fontSize: '1.15rem', color: '#86efac' }}></i>
              Konsultasi Panitia
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. KARTU UTAMA & ALUR INDENT SPMB */}
      <section style={{ padding: '0 0 70px', position: 'relative', zIndex: 3 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              marginTop: '-64px',
              background: '#ffffff',
              borderRadius: '24px',
              padding: '42px 32px',
              boxShadow: '0 20px 50px rgba(20, 66, 20, 0.10)',
              border: '1px solid #e2e8f0',
              borderTop: '5px solid #d4af37',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '34px' }}>
              <span
                style={{
                  display: 'inline-block',
                  color: '#1a5d1a',
                  background: '#e8f5e8',
                  padding: '5px 14px',
                  borderRadius: '999px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: '10px',
                }}
              >
                Panduan Singkat
              </span>
              <h2 style={{ fontSize: '1.85rem', color: '#144214', fontWeight: 800, marginBottom: '8px' }}>
                Alur Pendaftaran Indent SPMB
              </h2>
              <p style={{ color: '#64748b', maxWidth: '580px', margin: '0 auto', fontSize: '0.98rem' }}>
                Cukup tiga langkah mudah untuk mendaftarkan putra-putri Anda melalui portal resmi
                Indent SPMB SD Muhammadiyah Wonosari.
              </p>
            </div>

            {/* 3 Langkah */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '20px',
                marginBottom: '34px',
              }}
            >
              {ALUR_STEPS.map((item) => (
                <div
                  key={item.step}
                  style={{
                    background: '#f8faf9',
                    border: '1px solid #e2ece4',
                    borderRadius: '18px',
                    padding: '24px 22px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: '#1a5d1a',
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                      }}
                    >
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <span
                      style={{
                        fontSize: '1.6rem',
                        fontWeight: 800,
                        color: 'rgba(26, 93, 26, 0.16)',
                      }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Banner Ajakan Portal */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1a5d1a 0%, #144214 100%)',
                borderRadius: '18px',
                padding: '28px 28px',
                color: '#ffffff',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '20px',
              }}
            >
              <div style={{ maxWidth: '540px' }}>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#fde68a',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '6px',
                  }}
                >
                  Portal Resmi Terintegrasi
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '6px' }}>
                  Siap Mendaftar Indent SPMB?
                </h3>
                <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(255,255,255,0.88)' }}>
                  Anda akan diarahkan ke website khusus{' '}
                  <strong style={{ color: '#fde68a' }}>spmb.sdmuhwonosari.sch.id</strong> di tab baru.
                </p>
              </div>

              <a
                href={INDENT_SPMB_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: '#ffffff',
                  color: '#144214',
                  padding: '14px 26px',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '0.98rem',
                  textDecoration: 'none',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                Lanjut ke Portal Indent SPMB
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>
          </motion.div>

          {/* 3. KEUNGGULAN SEKOLAH */}
          <div
            style={{
              marginTop: '42px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px',
            }}
          >
            {KEUNGGULAN.map((item) => (
              <div
                key={item.title}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#e8f5e8',
                    color: '#1a5d1a',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.15rem',
                    flexShrink: 0,
                  }}
                >
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
