'use client';

interface FooterProps {
    contact?: {
        phone: string;
        email: string;
        address: string;
    };
}

export default function Footer({
    contact = {
        phone: '+91 91458 62308',
        email: 'sarina.cheesecake@gmail.com',
        address: 'Gopalpura, Jaipur, Rajasthan'
    }
}: FooterProps) {
    return (
        <footer className="border-t border-[#cba163] border-opacity-20 pt-16 pb-8 px-6 md:px-12 bg-[#25080d]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div className="space-y-4">
                    <h4 className="text-3xl font-medium italic text-[#f2efe9]">Sarina</h4>
                    <div className="space-y-2 opacity-60 font-sans-alt text-xs tracking-wide text-[#f2efe9] font-light">
                        <a href="https://wa.me/919145862308" target="_blank" rel="noopener noreferrer" className="block hover:opacity-100 transition-opacity">{contact.phone}</a>
                        <a href="mailto:sarina.cheesecake@gmail.com" className="block hover:opacity-100 transition-opacity">{contact.email}</a>
                        <p>{contact.address}</p>
                    </div>
                </div>

                <div className="flex gap-6">
                    <a href="https://instagram.com/sarina.cheesecake" target="_blank" rel="noopener noreferrer" className="text-[#cba163] hover:text-[#f2efe9] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="2" width="20" height="20" rx="5"></rect>
                            <circle cx="12" cy="12" r="4"></circle>
                            <circle cx="18" cy="6" r="1.5" fill="currentColor"></circle>
                        </svg>
                    </a>
                    <a href="https://www.facebook.com/share/1bdSSoRsm9/?mibextid=wwXIfr" className="text-[#cba163] hover:text-[#f2efe9] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                        </svg>
                    </a>
                    <a href="https://wa.me/919145862308" target="_blank" rel="noopener noreferrer" className="text-[#cba163] hover:text-[#f2efe9] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
                        </svg>
                    </a>
                </div>
            </div>

            <div className="mt-16 text-center md:text-left">
                <p className="font-sans-alt text-[10px] tracking-widest text-[#f2efe9] opacity-30 uppercase">
                    © {new Date().getFullYear()} Sarina Cheesecakes &amp; Bakery. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
