document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("youth-form");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const phone = document.getElementById("candidat-phone") ? document.getElementById("candidat-phone").value : '';
            const email = document.getElementById("candidat-email") ? document.getElementById("candidat-email").value : '';
            const niveau = document.getElementById("niveau-etude") ? document.getElementById("niveau-etude").value : '';
            const voeux = document.getElementById("voeux") ? document.getElementById("voeux").value : '';
            const motivations = document.getElementById("objectifs") ? document.getElementById("objectifs").value : '';
            const dispo = document.getElementById("dispo-rencontres") ? document.getElementById("dispo-rencontres").value : '';
            const numDestinataire = document.getElementById("destinataire") ? document.getElementById("destinataire").value : '225070747492870';

            const pdfContainer = document.createElement("div");
            pdfContainer.style.padding = "30px";
            pdfContainer.style.fontFamily = "arial, sans-serif";
            pdfContainer.style.color = "#333";
            pdfContainer.style.background = "#fff";

            pdfContainer.innerHTML = `
                <div style="text-align:center; border-bottom: 2px solid #1a365d; padding-bottom: 15px; margin-bottom: 20px;">
                    <h2 style="margin:0; color: #2bb673; font-size: 22px;">YOUTH INSTITUTION</h2>
                    <div style="height: 4px; background: linear-gradient(to right, #2bb673 33%, #ffd600 33% 66%, #ff3b30 66%); margin: 10px 0;"></div>
                    <p style="margin: 5px 0 0; font-size: 13px; font-weight: bold; color: #ff3b30; letter-spacing: 1px;">FICHE D'ADHÉSION OFFICIELLE</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="background: #1a365d; color: #ffd600; padding: 6px 12px; margin: 0 0 10px; font-size: 14px; border-radius: 4px;">1. IDENTITÉ ET CONTACT</h3>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Numéro WhatsApp :</strong> ${phone}</p>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Adresse Email :</strong> ${email}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="background: #1a365d; color: #ffd600; padding: 6px 12px; margin: 0 0 10px; font-size: 14px; border-radius: 4px;">2. PROFIL ET PÔLE SOUHAITÉ</h3>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Statut / Activité :</strong> ${niveau}</p>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Après la Formation :</strong> ${voeux}</p>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Motivations :</strong> ${motivations}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="background: #1a365d; color: #ffd600; padding: 6px 12px; margin: 0 0 10px; font-size: 14px; border-radius: 4px;">3. DISPONIBILITÉ</h3>
                    <p style="margin: 6px 0; font-size: 13px;"><strong>Disponibilités :</strong> ${dispo}</p>
                </div>

                <div style="margin-top: 40px; border-top: 1px solid #e5e7eb; padding-top: 10px; text-align: right; font-size: 11px; color: #6b7280;">
                    <p style="margin: 0;">Document généré automatiquement - YOUTH Institution</p>
                </div>
            `;

            const opt = {
                margin:       10,
                filename:     'Fiche_Adhesion_Youth_Institution.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2 },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(pdfContainer).save();

            const message = `*YOUTH INSTITUTION - FICHE D'ADHÉSION*%0A%0A` +
                `*1. IDENTITÉ ET CONTACT*%0A` +
                `• WhatsApp : ${phone}%0A` +
                `• Email : ${email}%0A%0A` +
                `*2. PROFIL ET PÔLE SOUHAITÉ*%0A` +
                `• Statut / Activité : ${niveau}%0A` +
                `• Après la Formation : ${voeux}%0A` +
                `• Motivations : ${motivations}%0A%0A` +
                `*3. DISPONIBILITÉ*%0A` +
                `• Disponibilités : ${dispo}%0A%0A` +
                `_Document généré automatiquement - YOUTH Institution_`;

            const whatsappUrl = `https://wa.me/${numDestinataire}?text=${message}`;
            setTimeout(function() {
                window.open(whatsappUrl, '_blank');
            }, 1000);
        });
    }
});