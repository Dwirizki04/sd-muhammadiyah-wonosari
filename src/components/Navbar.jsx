// src/components/Navbar.jsx
"use client"; 

import { useState, useEffect } from 'react'; 
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { db } from '@/lib/firebase'; 
import { doc, onSnapshot } from 'firebase/firestore'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); 
  const [isDonationOpen, setIsDonationOpen] = useState(false); // State saklar donasi reguler
  const [isTakjilOpen, setIsTakjilOpen] = useState(false); // State saklar donasi takjil
  const pathname = usePathname(); 

  const isActive = (path) => pathname === path ? 'active' : '';

  // Pantau status dari Firebase
  useEffect(() => {
    // 1. Listener Donasi Pembangunan (Reguler)
    const unsubDonasi = onSnapshot(doc(db, "site_settings", "donation_stats"), (docSnap) => {
      if (docSnap.exists()) {
        setIsDonationOpen(docSnap.data().isOpen);
      }
    });

    // 2. Listener Donasi Takjil 
    // (Menggunakan path 'settings' / 'donasi_takjil_stats' sesuai kode admin sebelumnya)
    const unsubTakjil = onSnapshot(doc(db, "settings", "donasi_takjil_stats"), (docSnap) => {
      if (docSnap.exists()) {
        setIsTakjilOpen(docSnap.data().isOpen);
      }
    });

    // Bersihkan listener saat komponen unmount
    return () => {
      unsubDonasi();
      unsubTakjil();
    };
  }, []);

  return (
    <header className="site-header">
      {/* Top Bar - Tetap sama */}
      {/*<div className="header-top">
        { <div className="container">
          <div className="header-info">
            <span><i className="fas fa-phone"></i> 0852-2644-3646</span>
            <span><i className="fas fa-envelope"></i> sdmuri63@gmail.com</span>
            <span><i className="fas fa-map-marker-alt"></i> Wonosari, Gunungkidul</span>
          </div>
        </div>
      </div>*/}

      <div className="header-main">
        <div className="container">
          <div className="header-content">
            <div className="logo-title-wrapper">
              <div className="header-logo left-logo">
                <Image src="/images/logo disdakmen .png" alt="Logo Dikdasmen" width={60} height={60} />
              </div>
              <h1 className="school-title">SD Muhammadiyah Wonosari</h1>
              <div className="header-logo right-logo">
                <Image src="/images/logo sdm woonsa.jpg" alt="Logo Sekolah" width={60} height={60} />
              </div>
            </div>

            <nav className={`main-nav ${isOpen ? 'active' : ''}`} id="main-nav">
              <ul>
                <li className={isActive('/')}><Link href="/" onClick={() => setIsOpen(false)}>Beranda</Link></li>
                <li className={isActive('/about')}><Link href="/about" onClick={() => setIsOpen(false)}>Tentang Kami</Link></li>
                <li className={isActive('/unggulan')}><Link href="/unggulan" onClick={() => setIsOpen(false)}>Program Unggulan</Link></li>
                <li className={isActive('/ekstrakurikuler')}><Link href="/ekstrakurikuler" onClick={() => setIsOpen(false)}>Ekstrakurikuler</Link></li>
                
                {/* MENU DONASI PEMBANGUNAN */}
                {isDonationOpen && (
                  <li className={isActive('/donasi')}>
                    <Link href="/donasi" onClick={() => setIsOpen(false)}>Donasi</Link>
                  </li>
                )}

                {/* --- MENU DONASI TAKJIL (BARU) --- */}
                {isTakjilOpen && (
                  <li className={isActive('/donasi-takjil')}>
                    <Link href="/donasi-takjil" onClick={() => setIsOpen(false)}>Sedekah Takjil</Link>
                  </li>
                )}
                
                <li className={isActive('/ppdb')}>
                  <Link href="/ppdb" onClick={() => setIsOpen(false)}>Indent SPMB</Link>
                </li>
                <li className={isActive('/contact')}><Link href="/contact" onClick={() => setIsOpen(false)}>Kontak</Link></li>
              </ul>
            </nav>

            <button 
              className={`menu-toggle ${isOpen ? 'active' : ''}`} 
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}