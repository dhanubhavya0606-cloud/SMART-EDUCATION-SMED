/**
 * Smart Education — SVG Illustrations & Icons
 * SIH26207 – Student Innovation: Smart Education
 * Handcrafted vector graphics matching the 9-screen reference image.
 */

const Illustrations = {
  // Brand Logo: Graduation cap
  logo: `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#FFFFFF"/>
      <path d="M5 13.18V17.18C5 19.94 8.13 22 12 22C15.87 22 19 19.94 19 17.18V13.18L12 17L5 13.18Z" fill="#FFFFFF" fill-opacity="0.85"/>
      <circle cx="21" cy="18" r="2" fill="#53D6C5"/>
    </svg>
  `,

  // Screen 1: Hero Stacked Books with Graduation Cap & Lavender Leaves (Exact Reference Style)
  heroBooks: `
    <svg viewBox="0 0 420 310" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 420px; height: auto;">
      <defs>
        <filter id="heroShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#5B36D6" flood-opacity="0.18" />
        </filter>
        <linearGradient id="bookBottomGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8A63F6"/>
          <stop offset="100%" stop-color="#6039D8"/>
        </linearGradient>
        <linearGradient id="bookTopGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#A182FA"/>
          <stop offset="100%" stop-color="#7651E8"/>
        </linearGradient>
        <linearGradient id="capTopGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7F5AF0"/>
          <stop offset="100%" stop-color="#5933C9"/>
        </linearGradient>
        <linearGradient id="leafLeftGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C7B6FA"/>
          <stop offset="100%" stop-color="#A68DF6"/>
        </linearGradient>
      </defs>

      <!-- Soft Lavender Ground Shadow Oval -->
      <ellipse cx="210" cy="252" rx="158" ry="18" fill="#D8CBFC" fill-opacity="0.55"/>

      <!-- Decorative Lavender Leaves (Left) -->
      <g opacity="0.72">
        <path d="M98 242 C82 208 82 178 96 154 C112 176 116 208 108 242 Z" fill="url(#leafLeftGrad)"/>
        <path d="M84 244 C64 220 56 196 64 176 C82 192 92 216 92 244 Z" fill="#D5C6FC"/>
        <path d="M114 242 C108 216 112 192 124 176 C132 196 130 220 122 242 Z" fill="#B8A3F8"/>
      </g>

      <!-- Decorative Lavender Leaves (Right) -->
      <g opacity="0.72">
        <path d="M322 242 C338 208 338 178 324 154 C308 176 304 208 312 242 Z" fill="url(#leafLeftGrad)"/>
        <path d="M336 244 C356 220 364 196 356 176 C338 192 328 216 328 244 Z" fill="#D5C6FC"/>
        <path d="M306 242 C312 216 308 192 296 176 C288 196 290 220 298 242 Z" fill="#B8A3F8"/>
      </g>

      <!-- Stacked Books & Graduation Cap -->
      <g filter="url(#heroShadow)">
        <!-- BOTTOM BOOK (Larger, angled perspective) -->
        <g>
          <!-- Book back/top cover -->
          <path d="M88 188 L268 176 C282 175 294 185 294 198 L294 232 C294 242 284 250 272 251 L94 244 C82 243 76 234 76 222 L76 202 C76 194 81 188 88 188 Z" fill="url(#bookBottomGrad)"/>
          <!-- Spine highlight -->
          <path d="M270 176 C284 175 294 185 294 198 L294 232 C294 242 284 250 272 251 L262 250 L262 177 Z" fill="#5430C0"/>
          <!-- Spine ridges -->
          <path d="M270 190 L290 189 M270 236 L290 235" stroke="#9F80FA" stroke-width="2" stroke-linecap="round"/>
          <!-- White pages block -->
          <path d="M86 196 L264 186 L264 242 L86 236 Z" fill="#F8F7FF"/>
          <!-- Page lines -->
          <path d="M92 206 L258 197 M92 216 L258 208 M92 226 L258 219" stroke="#E2DAFA" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Top cover rim -->
          <path d="M76 196 L266 184 L288 196 L98 206 Z" fill="#7D56EE"/>
        </g>

        <!-- TOP BOOK (Slightly smaller) -->
        <g>
          <path d="M112 142 L262 134 C274 133 284 142 284 153 L284 176 C284 185 275 192 264 193 L116 190 C105 189 100 181 100 170 L100 154 C100 147 105 142 112 142 Z" fill="url(#bookTopGrad)"/>
          <!-- Spine -->
          <path d="M262 134 C274 133 284 142 284 153 L284 176 C284 185 275 192 264 193 L254 192 L254 135 Z" fill="#633AD6"/>
          <!-- White pages -->
          <path d="M108 148 L254 141 L254 184 L108 182 Z" fill="#FFFFFF"/>
          <path d="M114 157 L248 151 M114 166 L248 161 M114 174 L248 170" stroke="#E5DDFC" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Top cover face -->
          <path d="M100 148 L258 140 L278 150 L120 158 Z" fill="#926FF8"/>
        </g>

        <!-- GRADUATION CAP (MORTARBOARD) ON TOP -->
        <g transform="translate(194, 88)">
          <!-- Cap Crown (Head base) -->
          <path d="M-40 16 C-40 28 40 28 40 16 L36 46 C36 56 -36 56 -36 46 Z" fill="#5D37CC"/>
          <path d="M-38 22 C-20 30 20 30 38 22" stroke="#7A54EA" stroke-width="2" fill="none"/>

          <!-- Mortarboard Diamond Top -->
          <polygon points="0,-32 86,-2 0,28 -86,-2" fill="#4E2BB8"/>
          <polygon points="0,-35 86,-5 0,25 -86,-5" fill="url(#capTopGrad)"/>
          <polygon points="0,-33 80,-5 0,22 -80,-5" fill="#7752E8" fill-opacity="0.35"/>

          <!-- Gold Center Button -->
          <circle cx="0" cy="-5" r="5" fill="#FBBF24"/>

          <!-- Gold Tassel Hanging Right -->
          <path d="M0 -5 C26 0 46 14 50 38" stroke="#F59E0B" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="50" cy="40" r="4" fill="#FBBF24"/>
          <path d="M46 42 L54 42 L56 60 L44 60 Z" fill="#FBBF24"/>
          <path d="M48 44 L48 58 M52 44 L52 58" stroke="#D97706" stroke-width="1.2"/>
        </g>
      </g>

      <!-- 4-Point Purple Sparkles -->
      <path d="M56 102 L60 112 L70 116 L60 120 L56 130 L52 120 L42 116 L52 112 Z" fill="#7651E8"/>
      <path d="M106 122 L109 129 L116 132 L109 135 L106 142 L103 135 L96 132 L103 129 Z" fill="#8B5CF6"/>
      <path d="M352 72 L356 82 L366 86 L356 90 L352 100 L348 90 L338 86 L348 82 Z" fill="#7651E8"/>
      <path d="M378 134 L381 140 L387 143 L381 146 L378 152 L375 146 L369 143 L375 140 Z" fill="#A78BFA"/>
    </svg>
  `,

  // Screen 2: Dashboard Header Book Illustration
  dashboardBook: `
    <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dashBookGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DDD6FE"/>
          <stop offset="100%" stop-color="#C4B5FD"/>
        </linearGradient>
      </defs>
      <!-- Purple open book -->
      <path d="M80 35 C65 25 35 25 20 32 L20 78 C35 71 65 71 80 81 C95 71 125 71 140 78 L140 32 C125 25 95 25 80 35 Z" fill="#7651E8"/>
      <!-- Pages inner -->
      <path d="M78 37 C64 28 37 28 24 34 L24 75 C37 69 64 69 78 78 Z" fill="#FFFFFF"/>
      <path d="M82 37 C96 28 123 28 136 34 L136 75 C123 69 96 69 82 78 Z" fill="#FFFFFF"/>
      <!-- Text lines in pages -->
      <line x1="32" y1="45" x2="68" y2="42" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="32" y1="53" x2="68" y2="50" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="32" y1="61" x2="58" y2="58" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="92" y1="42" x2="128" y2="45" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="92" y1="50" x2="128" y2="53" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="92" y1="58" x2="118" y2="61" stroke="#E6DFFF" stroke-width="2" stroke-linecap="round"/>
      <!-- Floating Sparkles -->
      <path d="M30 18 L32 23 L37 25 L32 27 L30 32 L28 27 L23 25 L28 23 Z" fill="#FBBF24"/>
      <path d="M135 15 L137 20 L142 22 L137 24 L135 29 L133 24 L128 22 L133 20 Z" fill="#53D6C5"/>
      <circle cx="80" cy="18" r="3" fill="#8B5CF6"/>
    </svg>
  `,

  // Screen 2: Rocket Ship Illustration for "Keep going!"
  rocket: `
    <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rocketBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8B5CF6"/>
          <stop offset="100%" stop-color="#5B36D6"/>
        </linearGradient>
        <linearGradient id="rocketFlame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="50%" stop-color="#FB923C"/>
          <stop offset="100%" stop-color="#EF4444"/>
        </linearGradient>
      </defs>
      <!-- Stars & sparkles background -->
      <path d="M30 40 L32 44 L36 46 L32 48 L30 52 L28 48 L24 46 L28 44 Z" fill="#FBBF24"/>
      <path d="M140 25 L142 29 L146 31 L142 33 L140 37 L138 33 L134 31 L138 29 Z" fill="#53D6C5"/>
      <circle cx="155" cy="65" r="3" fill="#7651E8" fill-opacity="0.5"/>
      <circle cx="45" cy="110" r="2.5" fill="#53D6C5"/>

      <!-- Rocket Group tilted at 45deg -->
      <g transform="translate(90, 75) rotate(45) translate(-90, -75)">
        <!-- Flame exhaust -->
        <path d="M90 100 C82 120 75 130 90 142 C105 130 98 120 90 100 Z" fill="url(#rocketFlame)"/>
        <path d="M90 100 C86 112 82 118 90 126 C98 118 94 112 90 100 Z" fill="#FEF08A"/>
        
        <!-- Cloud puffs -->
        <circle cx="75" cy="115" r="12" fill="#EDE9FE" fill-opacity="0.8"/>
        <circle cx="105" cy="115" r="12" fill="#EDE9FE" fill-opacity="0.8"/>

        <!-- Fins Left & Right -->
        <path d="M72 75 L56 94 C54 97 58 100 62 98 L72 90 Z" fill="#53D6C5"/>
        <path d="M108 75 L124 94 C126 97 122 100 118 98 L108 90 Z" fill="#53D6C5"/>
        
        <!-- Rocket Main Body -->
        <path d="M90 20 C76 42 72 75 72 95 L108 95 C108 75 104 42 90 20 Z" fill="url(#rocketBody)"/>
        
        <!-- Center decorative band -->
        <path d="M73 80 L107 80 L108 88 L72 88 Z" fill="#EDE9FE"/>

        <!-- Round Window Cockpit -->
        <circle cx="90" cy="55" r="12" fill="#FFFFFF"/>
        <circle cx="90" cy="55" r="9" fill="#53D6C5"/>
        <!-- Window glare -->
        <ellipse cx="88" cy="52" rx="4" ry="2.5" transform="rotate(-30 88 52)" fill="#FFFFFF" fill-opacity="0.8"/>
      </g>
    </svg>
  `,

  // Python Snake Logo
  python: `
    <svg width="34" height="34" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M54.8 5C27.9 5 29.6 16.6 29.6 16.6L29.7 28.7H55.4V32.3H19.5C19.5 32.3 5 30.7 5 57.5C5 84.3 17.7 82.7 17.7 82.7H25.3V72.1C25.3 72.1 24.9 59.5 37.6 59.5H63.1C63.1 59.5 74.9 59.9 74.9 48.3V16.6C74.9 16.6 77 5 54.8 5ZM44.2 12.3C47 12.3 49.3 14.6 49.3 17.4C49.3 20.2 47 22.5 44.2 22.5C41.4 22.5 39.1 20.2 39.1 17.4C39.1 14.6 41.4 12.3 44.2 12.3Z" fill="#3776AB"/>
      <path d="M55.2 105C82.1 105 80.4 93.4 80.4 93.4L80.3 81.3H54.6V77.7H90.5C90.5 77.7 105 79.3 105 52.5C105 25.7 92.3 27.3 92.3 27.3H84.7V37.9C84.7 37.9 85.1 50.5 72.4 50.5H46.9C46.9 50.5 35.1 50.1 35.1 61.7V93.4C35.1 93.4 33 105 55.2 105ZM65.8 97.7C63 97.7 60.7 95.4 60.7 92.6C60.7 89.8 63 87.5 65.8 87.5C68.6 87.5 70.9 89.8 70.9 92.6C70.9 95.4 68.6 97.7 65.8 97.7Z" fill="#FFD43B"/>
    </svg>
  `,

  // Data Structures Stack of Disks Logo
  dsa: `
    <svg width="34" height="34" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Disk 1 Bottom -->
      <g transform="translate(0, 36)">
        <path d="M20 30 C20 20 80 20 80 30 L80 44 C80 54 20 54 20 44 Z" fill="#4338CA"/>
        <ellipse cx="50" cy="30" rx="30" ry="12" fill="#6366F1"/>
        <ellipse cx="50" cy="28" rx="28" ry="10" fill="#818CF8"/>
      </g>
      <!-- Disk 2 Middle -->
      <g transform="translate(0, 18)">
        <path d="M20 30 C20 20 80 20 80 30 L80 44 C80 54 20 54 20 44 Z" fill="#4338CA"/>
        <ellipse cx="50" cy="30" rx="30" ry="12" fill="#6366F1"/>
        <ellipse cx="50" cy="28" rx="28" ry="10" fill="#818CF8"/>
      </g>
      <!-- Disk 3 Top -->
      <g transform="translate(0, 0)">
        <path d="M20 30 C20 20 80 20 80 30 L80 44 C80 54 20 54 20 44 Z" fill="#4338CA"/>
        <ellipse cx="50" cy="30" rx="30" ry="12" fill="#6366F1"/>
        <ellipse cx="50" cy="28" rx="28" ry="10" fill="#A5B4FC"/>
      </g>
    </svg>
  `,

  // Screen 4: Course Details Laptop with Code and Plant
  courseLaptop: `
    <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 280px; height: auto;">
      <defs>
        <filter id="laptopGlow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#7651E8" flood-opacity="0.15" />
        </filter>
      </defs>

      <!-- Soft glow behind laptop -->
      <ellipse cx="140" cy="140" rx="90" ry="40" fill="#F0EBFE"/>

      <!-- Stacked books on right of laptop -->
      <g transform="translate(200, 125)">
        <rect x="0" y="24" width="60" height="14" rx="3" fill="#53D6C5"/>
        <rect x="4" y="10" width="54" height="14" rx="3" fill="#8B5CF6"/>
        <rect x="6" y="0" width="50" height="10" rx="3" fill="#DDD6FE"/>
      </g>

      <!-- Potted plant on left -->
      <g transform="translate(18, 115)">
        <!-- Pot -->
        <path d="M12 30 L28 30 L25 48 L15 48 Z" fill="#DDD6FE"/>
        <!-- Leaves -->
        <ellipse cx="16" cy="20" rx="6" ry="10" transform="rotate(-20 16 20)" fill="#53D6C5"/>
        <ellipse cx="24" cy="20" rx="6" ry="10" transform="rotate(20 24 20)" fill="#2DD4BF"/>
        <ellipse cx="20" cy="12" rx="5" ry="9" fill="#10B981"/>
      </g>

      <!-- Laptop Group with Shadow -->
      <g filter="url(#laptopGlow)">
        <!-- Screen Outer Bezel -->
        <rect x="55" y="35" width="160" height="105" rx="10" fill="#2E236C"/>
        <!-- Screen Display Glass (Dark Navy) -->
        <rect x="63" y="43" width="144" height="89" rx="6" fill="#140E36"/>
        
        <!-- Glowing Code Symbol </ > on Screen -->
        <g transform="translate(108, 68)">
          <path d="M10 6 L0 18 L10 30" stroke="#53D6C5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16 32 L26 2" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 6 L42 18 L32 30" stroke="#53D6C5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Base / Keyboard area -->
        <path d="M30 140 L240 140 L225 152 C222 154 218 155 214 155 L56 155 C52 155 48 154 45 152 Z" fill="#7651E8"/>
        <!-- Trackpad -->
        <rect x="120" y="143" width="30" height="8" rx="2" fill="#5B36D6"/>
      </g>
    </svg>
  `,

  // Screen 6: My Progress 3D Golden Trophy on Pedestal with Sparkles
  trophy: `
    <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 220px; height: auto;">
      <defs>
        <filter id="trophyGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#F59E0B" flood-opacity="0.2" />
        </filter>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE68A"/>
          <stop offset="40%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
      </defs>

      <!-- Soft background glow -->
      <circle cx="120" cy="110" r="85" fill="#FEF3C7" fill-opacity="0.45"/>

      <!-- Golden Stars and Confetti Sparkles -->
      <path d="M45 45 L48 52 L55 55 L48 58 L45 65 L42 58 L35 55 L42 52 Z" fill="#FBBF24"/>
      <path d="M195 55 L198 61 L204 63 L198 65 L195 71 L192 65 L186 63 L192 61 Z" fill="#FBBF24"/>
      <path d="M50 140 L52 144 L56 146 L52 148 L50 152 L48 148 L44 146 L48 144 Z" fill="#53D6C5"/>
      <path d="M190 145 L192 149 L196 151 L192 153 L190 157 L188 153 L184 151 L188 149 Z" fill="#53D6C5"/>
      <circle cx="180" cy="35" r="4" fill="#8B5CF6"/>
      <circle cx="65" cy="85" r="3.5" fill="#53D6C5"/>

      <!-- Trophy Cup with Handles -->
      <g filter="url(#trophyGlow)">
        <!-- Left Handle -->
        <path d="M85 65 C55 65 55 105 88 112" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M85 65 C58 65 58 105 88 112" stroke="#FDE68A" stroke-width="3" stroke-linecap="round" fill="none"/>

        <!-- Right Handle -->
        <path d="M155 65 C185 65 185 105 152 112" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M155 65 C182 65 182 105 152 112" stroke="#FDE68A" stroke-width="3" stroke-linecap="round" fill="none"/>

        <!-- Main Cup Body -->
        <path d="M80 50 L160 50 C160 90 145 125 120 128 C95 125 80 90 80 50 Z" fill="url(#goldGrad)"/>
        <!-- Cup Rim highlight -->
        <ellipse cx="120" cy="50" rx="40" ry="8" fill="#FDE68A"/>
        <ellipse cx="120" cy="50" rx="36" ry="6" fill="#FBBF24"/>

        <!-- Cup Stem -->
        <path d="M112 128 L128 128 L125 148 L115 148 Z" fill="#D97706"/>
        <ellipse cx="120" cy="148" rx="15" ry="4" fill="#FBBF24"/>

        <!-- Pedestal Base (Dark Purple & Navy 2-tier stand) -->
        <!-- Tier 1 -->
        <rect x="98" y="152" width="44" height="16" rx="4" fill="#4338CA"/>
        <!-- Tier 2 Base -->
        <rect x="85" y="168" width="70" height="26" rx="6" fill="#1E1B4B"/>
        <!-- Plaque on pedestal -->
        <rect x="96" y="174" width="48" height="14" rx="3" fill="#FDE68A"/>
        <line x1="102" y1="181" x2="138" y2="181" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  // Screen 7: Doubt Assistant Cute 3D Robot with Laptop
  robot: `
    <svg viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 220px; height: auto;">
      <defs>
        <filter id="robotGlow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#7651E8" flood-opacity="0.12" />
        </filter>
      </defs>

      <!-- Soft pastel leaves around robot -->
      <path d="M30 180 C20 150 45 130 65 125" stroke="#53D6C5" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="38" cy="150" rx="10" ry="6" transform="rotate(-30 38 150)" fill="#53D6C5" fill-opacity="0.6"/>
      <ellipse cx="205" cy="155" rx="10" ry="6" transform="rotate(30 205 155)" fill="#C4B5FD" fill-opacity="0.6"/>
      <circle cx="190" cy="70" r="3" fill="#53D6C5"/>
      <circle cx="45" cy="80" r="2.5" fill="#7651E8"/>

      <g filter="url(#robotGlow)">
        <!-- Robot Antenna -->
        <line x1="120" y1="45" x2="120" y2="30" stroke="#7651E8" stroke-width="3" stroke-linecap="round"/>
        <circle cx="120" cy="27" r="5" fill="#53D6C5"/>

        <!-- Robot Head Dome -->
        <rect x="80" y="45" width="80" height="60" rx="24" fill="#FFFFFF"/>
        <rect x="80" y="45" width="80" height="60" rx="24" stroke="#E6DFFF" stroke-width="2"/>
        
        <!-- Visor Screen Face -->
        <rect x="90" y="55" width="60" height="35" rx="14" fill="#1E1B4B"/>
        <!-- Glowing Cyan Happy Digital Eyes -->
        <circle cx="107" cy="72" r="5" fill="#53D6C5"/>
        <circle cx="133" cy="72" r="5" fill="#53D6C5"/>
        <!-- Eye glares -->
        <circle cx="109" cy="70" r="1.5" fill="#FFFFFF"/>
        <circle cx="135" cy="70" r="1.5" fill="#FFFFFF"/>

        <!-- Cute pink cheek blushes -->
        <ellipse cx="98" cy="82" rx="4" ry="2" fill="#F472B6" fill-opacity="0.7"/>
        <ellipse cx="142" cy="82" rx="4" ry="2" fill="#F472B6" fill-opacity="0.7"/>

        <!-- Robot Body -->
        <rect x="92" y="108" width="56" height="48" rx="16" fill="#F0EBFE"/>
        <circle cx="120" cy="128" r="8" fill="#7651E8"/>

        <!-- Robot Arms & Hands typing -->
        <path d="M85 115 C70 125 75 145 100 150" stroke="#7651E8" stroke-width="6" stroke-linecap="round"/>
        <path d="M155 115 C170 125 165 145 140 150" stroke="#7651E8" stroke-width="6" stroke-linecap="round"/>

        <!-- Small Laptop on Desk -->
        <!-- Laptop screen tilted -->
        <rect x="88" y="132" width="64" height="36" rx="4" fill="#2E236C"/>
        <rect x="92" y="136" width="56" height="28" rx="2" fill="#140E36"/>
        <line x1="98" y1="145" x2="120" y2="145" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="98" y1="152" x2="135" y2="152" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/>
        <!-- Laptop keyboard base -->
        <path d="M80 168 L160 168 L154 176 L86 176 Z" fill="#7651E8"/>
      </g>
    </svg>
  `,

  // Screen 8 & 9: Botanical Leaves for Bottom Corners
  cornerLeavesLeft: `
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 160 C30 110 70 80 120 70" stroke="#53D6C5" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="45" cy="115" rx="18" ry="10" transform="rotate(-40 45 115)" fill="#53D6C5" fill-opacity="0.5"/>
      <ellipse cx="80" cy="90" rx="16" ry="9" transform="rotate(-25 80 90)" fill="#8B5CF6" fill-opacity="0.4"/>
      <ellipse cx="115" cy="72" rx="14" ry="8" transform="rotate(-15 115 72)" fill="#53D6C5" fill-opacity="0.6"/>
      <ellipse cx="25" cy="140" rx="15" ry="9" transform="rotate(-55 25 140)" fill="#C4B5FD" fill-opacity="0.5"/>
    </svg>
  `,

  cornerLeavesRight: `
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M160 160 C130 110 90 80 40 70" stroke="#8B5CF6" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="115" cy="115" rx="18" ry="10" transform="rotate(40 115 115)" fill="#53D6C5" fill-opacity="0.5"/>
      <ellipse cx="80" cy="90" rx="16" ry="9" transform="rotate(25 80 90)" fill="#8B5CF6" fill-opacity="0.4"/>
      <ellipse cx="45" cy="72" rx="14" ry="8" transform="rotate(15 45 72)" fill="#53D6C5" fill-opacity="0.6"/>
      <ellipse cx="135" cy="140" rx="15" ry="9" transform="rotate(55 135 140)" fill="#C4B5FD" fill-opacity="0.5"/>
    </svg>
  `,

  // Screen 9: Clipboard, Blue Pencil and Purple Clock
  clipboardClock: `
    <svg viewBox="0 0 260 230" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 250px; height: auto;">
      <defs>
        <filter id="boardShadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#7651E8" flood-opacity="0.14" />
        </filter>
      </defs>

      <!-- Ambient glow -->
      <circle cx="130" cy="120" r="90" fill="#F0EBFE" fill-opacity="0.7"/>

      <!-- CLIPBOARD GROUP -->
      <g filter="url(#boardShadow)" transform="translate(30, 20)">
        <!-- Wooden/Lavender Board -->
        <rect x="20" y="15" width="135" height="175" rx="14" fill="#C4B5FD"/>
        <rect x="20" y="15" width="135" height="175" rx="14" stroke="#A78BFA" stroke-width="2"/>

        <!-- Top Clamp (Silver/Navy) -->
        <rect x="62" y="5" width="50" height="20" rx="6" fill="#191445"/>
        <circle cx="87" cy="13" r="4" fill="#53D6C5"/>

        <!-- Paper Sheet -->
        <rect x="30" y="32" width="115" height="148" rx="6" fill="#FFFFFF"/>

        <!-- Checklists lines & checkmarks -->
        <!-- Item 1 -->
        <circle cx="48" cy="55" r="7" fill="#E7FAF7"/>
        <path d="M45 55 L47 57 L52 52" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="62" y1="55" x2="130" y2="55" stroke="#E6DFFF" stroke-width="3" stroke-linecap="round"/>

        <!-- Item 2 -->
        <circle cx="48" cy="80" r="7" fill="#E7FAF7"/>
        <path d="M45 80 L47 82 L52 77" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="62" y1="80" x2="125" y2="80" stroke="#E6DFFF" stroke-width="3" stroke-linecap="round"/>

        <!-- Item 3 -->
        <circle cx="48" cy="105" r="7" fill="#E7FAF7"/>
        <path d="M45 105 L47 107 L52 102" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="62" y1="105" x2="135" y2="105" stroke="#E6DFFF" stroke-width="3" stroke-linecap="round"/>

        <!-- Item 4 -->
        <circle cx="48" cy="130" r="7" fill="#E7FAF7"/>
        <path d="M45 130 L47 132 L52 127" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="62" y1="130" x2="115" y2="130" stroke="#E6DFFF" stroke-width="3" stroke-linecap="round"/>

        <!-- Item 5 -->
        <circle cx="48" cy="155" r="7" fill="#E7FAF7"/>
        <path d="M45 155 L47 157 L52 152" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <line x1="62" y1="155" x2="120" y2="155" stroke="#E6DFFF" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- BLUE PENCIL leaning on clipboard -->
      <g transform="translate(155, 60) rotate(15)">
        <rect x="0" y="10" width="12" height="75" fill="#3B82F6"/>
        <polygon points="0,85 12,85 6,98" fill="#FDE68A"/>
        <polygon points="4,93 8,93 6,98" fill="#1E293B"/>
        <rect x="0" y="0" width="12" height="10" rx="3" fill="#F472B6"/>
        <line x1="4" y1="10" x2="4" y2="85" stroke="#60A5FA" stroke-width="1.5"/>
      </g>

      <!-- PURPLE ANALOG CLOCK TIMER ON RIGHT -->
      <g transform="translate(175, 130)" filter="url(#boardShadow)">
        <!-- Outer Purple Rim -->
        <circle cx="36" cy="36" r="34" fill="#7651E8"/>
        <!-- Inner White Dial -->
        <circle cx="36" cy="36" r="28" fill="#FFFFFF"/>
        <!-- Hour markers -->
        <circle cx="36" cy="12" r="1.5" fill="#716D8C"/>
        <circle cx="60" cy="36" r="1.5" fill="#716D8C"/>
        <circle cx="36" cy="60" r="1.5" fill="#716D8C"/>
        <circle cx="12" cy="36" r="1.5" fill="#716D8C"/>
        <!-- Clock hands at ~10:10 -->
        <line x1="36" y1="36" x2="24" y2="22" stroke="#191445" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="36" y1="36" x2="48" y2="26" stroke="#53D6C5" stroke-width="2" stroke-linecap="round"/>
        <circle cx="36" cy="36" r="3" fill="#7651E8"/>
      </g>
    </svg>
  `
};

// Auto-populate elements with data-art attributes when DOM loads
function renderIllustrations() {
  document.querySelectorAll('[data-art]').forEach(el => {
    const key = el.getAttribute('data-art');
    if (Illustrations[key]) {
      el.innerHTML = Illustrations[key];
    }
  });
}
