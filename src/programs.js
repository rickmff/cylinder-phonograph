// The compiled shader programs.

import { programs } from './gl-util.js';
import { FS_BG, FS_BLUR, FS_COMP, FS_DOWN, FS_ENV, FS_IRR, FS_MAIN, FS_PRE, FS_PREF, FS_SHADOW, FS_SSAO, FS_UP, VS_FS, VS_MAIN, VS_PATCH, VS_SHADOW } from './shaders.js';

const [P_main,P_patch,P_pre,P_sh,P_env,P_pref,P_irr,P_bg,P_ssao,P_blur,P_down,P_up,P_comp,P_patchSh]=programs([
 [VS_MAIN,FS_MAIN],[VS_PATCH,FS_MAIN],[VS_MAIN,FS_PRE],[VS_SHADOW,FS_SHADOW],[VS_FS,FS_ENV],[VS_FS,FS_PREF],[VS_FS,FS_IRR],[VS_FS,FS_BG],
 [VS_FS,FS_SSAO],[VS_FS,FS_BLUR],[VS_FS,FS_DOWN],[VS_FS,FS_UP],[VS_FS,FS_COMP],[VS_PATCH,FS_SHADOW]]);

export { P_bg, P_blur, P_comp, P_down, P_env, P_irr, P_main, P_patch, P_patchSh, P_pre, P_pref, P_sh, P_ssao, P_up };
