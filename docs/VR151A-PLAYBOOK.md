# VR15.1A — Zabuza Master Sprite
Fecha: 2026-12-02. Base main: 0603ab95ea0d861605a7c6e4577c787ee4d8f43e (VR14.3 Lite). Rama: vr151a-zabuza-master.
## Alcance
Candidato artístico estático independiente, primera aparición: torso descubierto, correa diagonal, pantalones rayados azul gris, protecciones miméticas, vendajes faciales, protector Kirigakure y Kubikiribōchō. Referencia: https://naruto.fandom.com/wiki/Zabuza_Momochi ; adaptación original por raster de polígonos enteros, no calco. Perfil derecho espejado; asimetría de arma queda pendiente. Espada opcional, incorporada al raster de revisión; no es todavía una capa de animación integrada.
## Recursos
- src/art-review/zabuza-vr151a-master.js — cuatro filas de 96×144, atlas transparente 96×576, orden down/left/right/up; pies y=136; buildZabuza(dir,weapon), makeZabuzaMaster(weapon).
- zabuza-character-art-lab.html — compara Zabuza candidato, makeActorSheet('zabuza') real de 24×32, Naruto VR12.1.3 real y Kabuto VR8.8 real; selector de dirección, fondo, tamaño nativo, arma, exportación PNG, checklist y fallback rotulado.
- Escala de comparación: sprite legado 2.34×3.12 unidades; candidato mismo marco con ancla de pies explícita; Naruto 128×2.2/76; Kabuto 1.6×2.4. No se homogeneiza altura aparente.
## QA ejecutado
JS raster final descargado del repositorio, 8/8 variantes (4 direcciones por 2 estados del arma), cada una con un único componente opaco de 4 vecinos, pies y136, sin recorte. Píxeles armados: 6677/5982/5982/6666; sin arma: 5524/4024/4024/5512. Sintaxis JS del lab verificada mediante AsyncFunction. Verificación en navegador real y aprobación estética pendientes; no afirmar que recursos remotos cargaron hasta probar el lab. El archivo no importa game.js ni escribe saves; no se modifica gameplay ni main.
## Links
- Producción estable: https://naruto2-5d.pages.dev/
- GitHub: https://github.com/Whoisnicko/Naruto2.5D/tree/vr151a-zabuza-master
- Laboratorio fuente: https://github.com/Whoisnicko/Naruto2.5D/blob/vr151a-zabuza-master/zabuza-character-art-lab.html
- Preview Cloudflare: confirmar URL del bot de despliegue antes de darla como operativa.
## Aceptación
Fidelidad, anatomía, rostro/vendas, vestimenta, espada, cuatro direcciones, calidad frente a Kabuto. No integrar ni avanzar a VR15.2 hasta aprobación explícita.