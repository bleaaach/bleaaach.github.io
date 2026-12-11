window.FAQ_DATA = {
 "updated": "2026-11-17",
 "categories": [
  {
   "id": "flash",
   "en": "Flashing & recovery",
   "zh": "刷机与恢复",
   "icon": "ph-rocket-launch"
  },
  {
   "id": "boot",
   "en": "Boot & startup",
   "zh": "启动与开机",
   "icon": "ph-power"
  },
  {
   "id": "camera",
   "en": "Cameras",
   "zh": "相机",
   "icon": "ph-camera"
  },
  {
   "id": "network",
   "en": "Network & remote access",
   "zh": "网络与远程访问",
   "icon": "ph-wifi-high"
  },
  {
   "id": "storage",
   "en": "Storage & SSD",
   "zh": "存储与 SSD",
   "icon": "ph-hard-drive"
  },
  {
   "id": "io",
   "en": "USB, serial & CAN",
   "zh": "USB、串口与 CAN",
   "icon": "ph-usb"
  },
  {
   "id": "hardware",
   "en": "Assembly & accessories",
   "zh": "装配与配件",
   "icon": "ph-wrench"
  },
  {
   "id": "power",
   "en": "Power & thermal",
   "zh": "供电与散热",
   "icon": "ph-plug"
  },
  {
   "id": "software",
   "en": "Software & SDKs",
   "zh": "软件与 SDK",
   "icon": "ph-code"
  },
  {
   "id": "support",
   "en": "Warranty & RMA",
   "zh": "保修与返修",
   "icon": "ph-shield-check"
  },
  {
   "id": "spec",
   "en": "Specs & compatibility",
   "zh": "规格与兼容性",
   "icon": "ph-list-checks"
  }
 ],
 "items": [
  {
   "id": "flash-jetpack-5-on-an-a205-b4127b",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Can I flash JetPack 5 on an A205 board unit preloaded with JetPack 4.6, and is it safe?",
    "zh": "搭载 A205 载板、预装 JetPack 4.6 的迷你主机可以刷 JetPack 5 吗？刷机影响正常使用吗？"
   },
   "a": {
    "en": "The A205 flashing guide applies to this model; burn the image following the [A205 flashing guide](https://wiki.seeedstudio.com/reComputer_A205_Flash_System/). Flashing does not affect normal use.",
    "zh": "A205 刷机教程可适配该机型；按 [A205 刷机教程](https://wiki.seeedstudio.com/reComputer_A205_Flash_System/) 烧录即可，刷机不影响正常使用。"
   },
   "meta": [
    {
     "en": "reComputer A205 carrier board",
     "zh": "reComputer A205 载板"
    }
   ]
  },
  {
   "id": "yolov8-on-a-jetson-sub-mini-5c4814",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "YOLOv8 on a Jetson Sub Mini PC (Xavier NX) reports a Python version too low. Can I flash JetPack 5?",
    "zh": "Jetson Sub Mini PC（Xavier NX）运行 YOLOv8 提示 Python 版本过低，能刷 JetPack 5 吗？"
   },
   "a": {
    "en": "The module supports JetPack 5. Follow the [A205 flashing guide](https://wiki.seeedstudio.com/reComputer_A205_Flash_System/) to flash and upgrade.",
    "zh": "该模组支持刷 JetPack 5，参考 [A205 刷机教程](https://wiki.seeedstudio.com/reComputer_A205_Flash_System/) 刷机升级。"
   },
   "meta": [
    {
     "en": "reComputer A205 / Sub Mini PC (Xavier NX)",
     "zh": "reComputer A205 / Sub Mini PC（Xavier NX）"
    }
   ]
  },
  {
   "id": "orin-nx-flashing-fails-with-an-27c401",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Orin NX flashing fails with an NFS mount error and missing p3768 config. Is the LED off in Recovery normal?",
    "zh": "烧录 Orin NX 报 NFS 挂载失败、缺 p3768 配置文件，进 Recovery 后指示灯熄灭正常吗？"
   },
   "a": {
    "en": "The LED turning off in Recovery mode is normal. Do not remove the jumper cap, since removing it causes the NFS mount failure; keep it inserted and flash again.",
    "zh": "进 Recovery 后指示灯熄灭属于正常现象；跳线帽不要拔（拔下会导致 NFS 挂载失败），保持插入状态再烧录。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX",
     "zh": "Jetson Orin NX"
    }
   ]
  },
  {
   "id": "will-the-seeed-jetson-flashing-tool-fcbfb7",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Why will the Seeed Jetson flashing tool not open when double-clicked as administrator?",
    "zh": "Seeed Jetson 刷机程序双击（含管理员权限）打不开怎么办？"
   },
   "a": {
    "en": "The tool is a Python program, so do not double-click the exe. Run it from source or from the command line following the [Seeed-Jetson-DevelopTool](https://github.com/Seeed-Projects/Seeed-Jetson-DevelopTool) instructions.",
    "zh": "这是 Python 程序，不要双击 exe 文件；按 [Seeed-Jetson-DevelopTool](https://github.com/Seeed-Projects/Seeed-Jetson-DevelopTool) 的教程以源码或命令行方式打开。"
   },
   "meta": []
  },
  {
   "id": "flashing-on-a-seeed-carrier-board-f3043f",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Why does flashing on a Seeed carrier board get stuck compared with the NVIDIA official flow?",
    "zh": "国产板或 Seeed 自研载板刷机卡住，和 NVIDIA 官方流程有什么不同？"
   },
   "a": {
    "en": "Third-party boards built on Seeed carrier boards cannot be flashed directly with NVIDIA SDK Manager; follow the Seeed Wiki guide for the product. Use an Ubuntu PC to write Seeed firmware. For small purchase quantities, flashing directly is the fastest option.",
    "zh": "国产板属于 Seeed 自研载板，不能直接用 NVIDIA SDK Manager 刷机；请按对应产品的 Seeed Wiki 教程操作。刷写 Seeed 固件建议使用 Ubuntu 电脑。采购数量不多时，直接烧录速度最快。"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano",
     "zh": "Jetson Orin Nano"
    },
    {
     "en": "Seeed carrier board",
     "zh": "Seeed 自研载板"
    }
   ]
  },
  {
   "id": "troubleshoot-usb-timeout-and-unstable-17859a",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "How do I troubleshoot USB timeout and unstable cable errors while flashing?",
    "zh": "刷机提示 USB 超时、数据线不稳定，应该怎么排查？"
   },
   "a": {
    "en": "Use a good-quality short USB data cable, preferably USB 3.0; do not use a charge-only cable. Connect the cable directly to a host USB port and avoid USB hubs.\n\nIf a USB timeout appears, replace the data cable or the USB port first, then re-enter recovery mode and flash again.\n\nMake sure the firmware package is fully extracted; keep the extracted firmware on the local SSD rather than on an external drive. If it still fails, disconnect board power and USB, wait about ten seconds, re-enter recovery mode and try again.\n\nBefore flashing, confirm that `lsusb` lists the APX device; otherwise flashing keeps timing out.",
    "zh": "优先使用质量好的短 USB 数据线，最好支持 USB 3.0；不要使用只能充电的数据线。线缆应直接连接主机 USB 接口，避免 USB Hub。\n\n若提示 USB 超时，先更换数据线或 USB 接口，再重新进入恢复模式刷机。\n\n确认固件包已完整解压；固件解压位置建议放在本机 SSD，不要放在外接硬盘中刷机。若仍失败，断开开发板电源和 USB，等待十多秒后重新进入恢复模式再试。\n\n刷机前确认：`lsusb` 里要能看到 APX 设备，否则会一直超时失败。"
   },
   "meta": []
  },
  {
   "id": "should-i-flash-with-the-seeed-2c0ef1",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Should I flash with the Seeed official image or with NVIDIA SDK Manager?",
    "zh": "刷机时应该使用 Seeed 官方镜像还是 NVIDIA SDK Manager？"
   },
   "a": {
    "en": "Flash with the Seeed official tutorial and image for the product first. Seeed devices and custom carrier boards usually include a customized BSP, drivers and configuration, so the NVIDIA official developer kit flow cannot be applied directly.\n\nIf you use SDK Manager, select the correct device model and target JetPack version.\n\nIf SDK Manager has a login problem, check that the NVIDIA account profile is complete and that the network can reach NVIDIA services; offline flashing bypasses the account login but requires the matching L4T package prepared in advance.",
    "zh": "优先按对应产品的 Seeed 官方教程和镜像刷写。Seeed 设备和自研载板通常包含定制 BSP、驱动和配置，不能直接套用 NVIDIA 官方开发套件的流程。\n\n如使用 SDK Manager，需要选择正确的设备型号和目标 JetPack 版本。\n\n若 SDK Manager 登录异常，可检查 NVIDIA 账号资料是否完善、网络是否可连接 NVIDIA 服务；离线烧录方式可绕过账号登录，但需要提前准备对应 L4T 安装包。"
   },
   "meta": []
  },
  {
   "id": "recover-after-flashing-the-wrong-device-424769",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "How do I recover after flashing the wrong device model or the wrong JetPack version?",
    "zh": "刷错 Jetson 设备型号或刷错版本后，如何恢复？"
   },
   "a": {
    "en": "Re-enter recovery mode and flash again with the model and JetPack version that match the target product Wiki. Before flashing, confirm the actual hardware model, carrier board type, module specification and target system version.",
    "zh": "重新进入恢复模式，按目标产品 Wiki 中对应型号和 JetPack 版本重新刷写。\n\n刷写前确认实际硬件型号、载板类型、模组规格，以及目标系统版本。"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano",
     "zh": "Jetson Orin Nano"
    }
   ]
  },
  {
   "id": "fix-firmware-extraction-failures-and-a-bbd2cd",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "How do I fix firmware extraction failures and a flood of tar errors?",
    "zh": "固件解压失败、tar 报错很多，应该怎么处理？"
   },
   "a": {
    "en": "Firmware extraction failures are usually related to the extraction location or the integrity of the archive. Suggested steps:\n\n1. Extract the firmware to the local SSD, not to an external drive or USB stick used for flashing;\n2. With a WSL environment, check the archive integrity inside wsl;\n3. If the problem persists, flash directly inside wsl, which can be faster.\n\nSee the [WSL2 flashing tutorial](https://wiki.seeedstudio.com/ai_robotics_flash_jetpack_with_wsl2/) for the WSL2 flashing flow.",
    "zh": "固件解压失败通常与解压位置或压缩包完整性有关。建议：\n\n1. 把固件解压到本机 SSD，不要放在外接硬盘或 U 盘中刷机；\n2. 使用 WSL 环境的，进入 wsl 检查压缩包是否完整；\n3. 问题持续时，可直接进 wsl 里刷机，可能更快。\n\nWSL2 刷机流程参考 [WSL2 刷机教程](https://wiki.seeedstudio.com/ai_robotics_flash_jetpack_with_wsl2/)。"
   },
   "meta": []
  },
  {
   "id": "device-still-will-not-boot-after-40e47b",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "The device still will not boot after flashing. Is reflashing the system on the SSD enough?",
    "zh": "刷机后仍无法启动，是否只需重刷 SSD 中的系统？"
   },
   "a": {
    "en": "Besides the system on the SSD, the Jetson module also contains boot-related code (the bootloader). Reflashing only the SSD may not solve every boot problem. Re-burn the complete system, including the module bootloader, following the Seeed official tutorial: [JetPack flashing tutorial](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/).",
    "zh": "除了 SSD 中的系统，Jetson 模组内部也包含启动相关的代码（引导代码）。仅重刷 SSD 可能无法解决所有启动问题。\n\n建议直接参考 Seeed 官方教程重新烧录整套系统，包括模组中的引导代码。\n\n刷机教程：[JetPack 刷机教程](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/)"
   },
   "meta": []
  },
  {
   "id": "if-sdk-manager-cannot-log-in-be4544",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "What can I do if SDK Manager cannot log in, and how does offline flashing work?",
    "zh": "SDK Manager 登录不上怎么办？离线烧录怎么操作？"
   },
   "a": {
    "en": "Troubleshooting for SDK Manager login problems:\n\n1. Check that the NVIDIA account profile is complete;\n2. Check that the network can reach NVIDIA servers;\n3. Clear the cache and retry.\n\nIf login still fails, use offline flashing: download the matching L4T package from the NVIDIA site in advance, then select offline mode in SDK Manager, which skips the NVIDIA account login.\n\nSDK Manager is also available for Windows and can flash directly.",
    "zh": "SDK Manager 登录异常的排查方法：\n\n1. 检查 NVIDIA 账号个人资料是否完善；\n2. 检查网络是否可连接 NVIDIA 服务器；\n3. 清理缓存后重试。\n\n如果仍无法登录，可使用离线烧录方式：提前从 NVIDIA 官网下载对应 L4T 安装包，在 SDK Manager 中选择离线模式烧录，此方法可跳过 NVIDIA 账号登录。\n\nSDK Manager 也支持 Windows 版本直接刷机。"
   },
   "meta": []
  },
  {
   "id": "when-flashing-jetson-agx-thor-with-b47b5b",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "When flashing Jetson AGX Thor with SDK Manager, should I select Developer Kit or T5000?",
    "zh": "Jetson AGX Thor 平台刷机时，SDK Manager 选 Developer Kit 还是 T5000？"
   },
   "a": {
    "en": "Select DevKit (Developer Kit). The T5000 option may exist for compatibility with carrier boards of other models; for the Thor platform, choose DevKit directly.",
    "zh": "选择 DevKit（Developer Kit）。T5000 选项可能是为了兼容其他型号的载板，Thor 平台直接选 DevKit 即可。"
   },
   "meta": [
    {
     "en": "Jetson AGX Thor",
     "zh": "Jetson AGX Thor"
    }
   ]
  },
  {
   "id": "thor-developer-kit-usb-installer-fail-78779b",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Why does a Thor developer kit USB installer fail, and how should the system be installed?",
    "zh": "Thor 开发板用 USB 启动盘安装失败，应该怎么排查和安装？"
   },
   "a": {
    "en": "Use SDK Manager to install the system; USB stick installation frequently runs into problems, while SDK Manager has almost no issues other than network. Before installing, confirm that the UEFI firmware version is compatible with the JetPack version; see the NVIDIA official UEFI ISO compatibility matrix. If the firmware version does not match, install a lower version first (for example 38.4) and then upgrade to the target version (for example 39.2). SDK Manager is available for both Windows and Ubuntu.",
    "zh": "建议直接使用 SDK Manager 安装系统，U 盘安装经常出现问题。SDK Manager 除了网络问题外几乎没有其他问题。安装前需确认 UEFI 固件版本与 JetPack 版本的兼容性，可参考 NVIDIA 官方 UEFI ISO 兼容性矩阵。如果固件版本不匹配，可尝试先装较低版本（如 38.4），再升级到目标版本（如 39.2）。SDK Manager 同时支持 Windows 和 Ubuntu 版本。"
   },
   "meta": [
    {
     "en": "Jetson AGX Thor",
     "zh": "Jetson AGX Thor"
    }
   ]
  },
  {
   "id": "after-flashing-the-keyboard-and-mouse-9b7c48",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "After flashing, the keyboard and mouse do not respond. How do I log in over the serial console?",
    "zh": "刷机后键盘鼠标无反应（指示灯不亮），如何通过串口登录系统？"
   },
   "a": {
    "en": "No system setup page appearing after flashing, with peripherals unresponsive, may mean the flashing process was incomplete or the system failed to boot. Log in over the serial console to investigate: connect the Jetson Type-C port to a PC with a Type-C data cable, then connect to the serial port on the PC with MobaXterm (Windows) or screen (Linux) at 115200 baud to reach the Jetson terminal. Replug the cable and check which serial device it maps to. See the [system log tutorial](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/) (the document covers a different product, but the steps are the same; no USB2TTL tool is needed, use the Type-C data cable directly). For the J501 mini Type-C port, see the [J401 getting started guide](https://wiki.seeedstudio.com/recomputer_jetson_robotics_j401_getting_started/#usb-20-type-c-port).",
    "zh": "刷机后未出现系统配置页面且外设无反应，可能是刷机过程不完整或系统引导异常。可通过串口登录系统排查：使用 Type-C 数据线连接 Jetson 的 Type-C 口到 PC，在 PC 端用 MobaXterm（Windows）或 screen（Linux）连接串口，波特率设为 115200，即可登录 Jetson 终端。插拔数据线后查看映射到哪个串口设备。参考 [获取系统日志教程](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)（文档对应产品可能不同，但操作步骤一致，不需要 USB2TTL 工具，直接用 Type-C 数据线）。J501 mini 的 Type-C 口参考 [J401 入门教程](https://wiki.seeedstudio.com/recomputer_jetson_robotics_j401_getting_started/#usb-20-type-c-port)。"
   },
   "meta": [
    {
     "en": "reComputer J501 mini / Jetson AGX Orin",
     "zh": "reComputer J501 mini / Jetson AGX Orin"
    }
   ]
  },
  {
   "id": "flashing-firmware-archive-downloads-with-a23bef",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "The flashing firmware archive downloads with an unexpected file size. What should I do?",
    "zh": "刷机固件压缩包下载后大小异常怎么办？"
   },
   "a": {
    "en": "An unexpected archive size is usually caused by the network: a corporate VPN with low bandwidth, or no proxy at all, can leave the download incomplete. After downloading, place the file in the required firmware path; the path differs by host system, and Linux and Windows use different locations.",
    "zh": "下载的压缩包大小不对通常是网络问题导致：公司网络自带 VPN 但网速不快，或未挂代理，都可能导致下载不完整。下载完成后需要放在指定的固件路径下，路径因主机系统而异，Linux 和 Windows 不同。"
   },
   "meta": []
  },
  {
   "id": "there-a-direct-script-to-flash-8ef207",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Is there a direct script to flash back from Ubuntu 24.04 to Ubuntu 22.04?",
    "zh": "设备刷成 Ubuntu 24.04 后想刷回 22.04，有直接刷的脚本吗？"
   },
   "a": {
    "en": "Ubuntu and JetPack versions are bound together, so the Ubuntu version cannot be switched on its own; reflash the matching JetPack version. JetPack 6.2 corresponds to Ubuntu 22.04. Download the matching L4T package from the NVIDIA site, or follow the Seeed official flashing tutorial.\n\nNVIDIA L4T download: [Jetson Linux r36.4.3](https://developer.nvidia.com/embedded/jetson-linux-r3643)\n\nSeeed flashing tutorial: [reComputer Jetson Super getting started](https://wiki.seeedstudio.com/recomputer_jetson_super_getting_started/)",
    "zh": "Ubuntu 和 JetPack 的版本是绑定的，不能单独切换 Ubuntu 版本。需要重新刷对应版本的 JetPack。\n\n刷 JetPack 6.2 对应的就是 Ubuntu 22.04。可从 NVIDIA 官网下载对应 L4T 安装包，或参考 Seeed 官方刷机教程。\n\nNVIDIA L4T 下载：[Jetson Linux r36.4.3](https://developer.nvidia.com/embedded/jetson-linux-r3643)\n\nSeeed 刷机教程：[reComputer Jetson Super 入门教程](https://wiki.seeedstudio.com/recomputer_jetson_super_getting_started/)"
   },
   "meta": []
  },
  {
   "id": "flashing-in-a-virtual-machine-hangs-17534e",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Flashing in a virtual machine hangs at around 90 percent. How do I troubleshoot it?",
    "zh": "虚拟机刷机到 90% 左右卡住，如何排查？"
   },
   "a": {
    "en": "First determine whether flashing runs on a physical Ubuntu host or in a virtual machine. In a virtual machine the device reboots during flashing, so it must be re-attached to the virtual machine USB port promptly.\n\nRun `lsusb` on the host to confirm the device is detected; at the wait for bootup stage, try unplugging and replugging the power plug, then re-attach it to the virtual machine.\n\nIf only one board out of several shows the problem and multiple cables have already been replaced, that board is more likely to have an intermittent fault.",
    "zh": "先确认是物理 Ubuntu 主机还是虚拟机刷机。虚拟机刷机时设备在刷机过程中会重启，需要及时将设备重新接入虚拟机 USB。\n\n可在主机上执行 `lsusb` 确认设备是否被检测到；在 wait for bootup 阶段尝试手动插拔电源插头后重新接入虚拟机。\n\n若多块板子中只有一块出现该问题，且已更换过多根数据线，则更可能是该板子的偶发性故障。"
   },
   "meta": []
  },
  {
   "id": "firmware-extraction-fails-every-time-in-170775",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Firmware extraction fails every time in the flashing tool. Can I skip it, and which folder on Linux?",
    "zh": "刷机工具每次下载完固件解压都失败，能跳过解压吗？Linux 电脑固件要解压到哪个文件夹？"
   },
   "a": {
    "en": "The extraction step in the tool can be skipped:\n\n- WSL: copy the firmware into the firmware folder inside WSL to skip it;\n- Linux: decompress the firmware and run the flashing command directly.\n\nSee the [JetPack flashing tutorial](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/).",
    "zh": "可以跳过工具的解压步骤：\n\n- WSL 环境：先把固件复制到 WSL 内的固件文件夹即可跳过；\n- Linux 环境：直接解压固件后执行刷机指令。\n\n参考刷机教程：[JetPack 刷机教程](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/)"
   },
   "meta": []
  },
  {
   "id": "build-a-custom-flashing-image-for-b9794a",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "Can I build a custom flashing image for Orin NX 16GB from source?",
    "zh": "Orin NX 16GB 能否从源码编译定制刷机镜像？如何操作？"
   },
   "a": {
    "en": "Yes. Build a custom flashing image from source following the Seeed DIY BSP tutorial: [DIY BSP tutorial](https://wiki.seeedstudio.com/make_diy_bsp_for_jetson/).",
    "zh": "可以。参考 Seeed DIY BSP 教程从源码构建定制刷机镜像：[DIY BSP 教程](https://wiki.seeedstudio.com/make_diy_bsp_for_jetson/)"
   },
   "meta": [
    {
     "en": "Jetson Orin NX 16GB",
     "zh": "Jetson Orin NX 16GB"
    }
   ]
  },
  {
   "id": "back-up-a-recomputer/jetson-system-image-4275a2",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "How do I back up a reComputer/Jetson system image, and can it be restored to another device?",
    "zh": "reComputer/Jetson 系统镜像如何备份？能恢复到另一台设备吗？"
   },
   "a": {
    "en": "Official guide (backup and restore): [reComputer backup and restore tutorial](https://wiki.seeedstudio.com/create_backup_and_restore_on_recomputer/). A completed backup image can be restored to another device; ISO images for custom carrier boards require dedicated adaptation and cannot be made with the official tool directly.",
    "zh": "官方教程（备份与恢复）：[reComputer 备份与恢复教程](https://wiki.seeedstudio.com/create_backup_and_restore_on_recomputer/)\n\n备份完成的镜像可恢复到另一台设备；自研载板的 ISO 镜像需要专门适配，无法直接用官方工具制作。"
   },
   "meta": []
  },
  {
   "id": "flash-the-recomputer-mini-j3040-debb20",
   "cat": "flash",
   "src": "kb",
   "q": {
    "en": "How do I flash the reComputer Mini J3040?",
    "zh": "reComputer Mini J3040 如何刷机？"
   },
   "a": {
    "en": "See the [JetPack OS flashing section](https://wiki.seeedstudio.com/cn/recomputer_jetson_mini_getting_started/#刷写-jetpack-操作系统) in the reComputer Mini J3040 getting started guide.",
    "zh": "教程：reComputer Mini J3040 的 [刷写 JetPack 操作系统](https://wiki.seeedstudio.com/cn/recomputer_jetson_mini_getting_started/#刷写-jetpack-操作系统)"
   },
   "meta": [
    {
     "en": "reComputer Mini J3040",
     "zh": "reComputer Mini J3040"
    }
   ]
  },
  {
   "id": "wiki-troubleshooting-installation",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Where do I start when an installation or flashing step fails?",
    "zh": "安装或刷机步骤失败时，应该从哪里开始排查？"
   },
   "a": {
    "en": "The wiki troubleshoots installation step by step: host setup, recovery mode, driver installation and the errors that show up in between. Full guide: [Troubleshooting installation](https://wiki.seeedstudio.com/Troubleshooting_Installation/).",
    "zh": "Wiki 提供了安装故障的分步排查：主机环境、恢复模式、驱动安装，以及各环节常见的报错。完整教程：[安装故障排查](https://wiki.seeedstudio.com/cn/Troubleshooting_Installation/)。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/Troubleshooting_Installation/"
  },
  {
   "id": "wiki-flashing-errors",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "What are the common flashing errors, and what causes them?",
    "zh": "刷机过程中常见的报错有哪些，原因是什么？"
   },
   "a": {
    "en": "USB timeouts during flashing come from the cable, the host port or an incomplete extraction, not from the board. Full guide: [common flashing errors](https://wiki.seeedstudio.com/usb_timeout_during_flash/).",
    "zh": "刷机时的 USB 超时通常来自数据线、主机 USB 口或解压不完整，而不是板子本身。完整教程：[常见刷机报错](https://wiki.seeedstudio.com/cn/usb_timeout_during_flash/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/usb_timeout_during_flash/"
  },
  {
   "id": "wiki-usb-a-ethernet-hdmi",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "USB-A, Ethernet and HDMI do not work after flashing — what went wrong?",
    "zh": "刷机完成后 USB-A、网口没有反应，或没有 HDMI 显示，是什么问题？"
   },
   "a": {
    "en": "Check file integrity first — Seeed publishes SHA256 checksums for the images. On some carrier boards, especially the A60X series, the driver patch must be copied into the **Linux_for_tegra** directory before flashing; some of those files need **sudo**, and copying a directory needs the **-r** flag.",
    "zh": "先校验文件完整性 —— Seeed 为镜像提供了 SHA256 校验值。部分载板（尤其是 A60X 系列）必须先把驱动补丁复制到 **Linux_for_tegra** 目录再刷机；其中有些文件需要 **sudo** 权限，复制目录时要带 **-r** 参数。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/usb_timeout_during_flash/"
  },
  {
   "id": "wiki-disk-encryption",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "How do I encrypt the Jetson disk before flashing an image?",
    "zh": "刷写镜像前如何对 Jetson 的磁盘加密？"
   },
   "a": {
    "en": "Encryption is configured in the flashing step for your board rather than after boot. Full guide: [encrypting the Jetson disk](https://wiki.seeedstudio.com/how_to_encrypt_the_disk_for_jetson/).",
    "zh": "加密需要在对应板型的刷机流程中配置，而不是进系统后再做。完整教程：[Jetson 磁盘加密](https://wiki.seeedstudio.com/cn/how_to_encrypt_the_disk_for_jetson/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/how_to_encrypt_the_disk_for_jetson/"
  },
  {
   "id": "first-boot-was-interrupted-and-the-7c3df2",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "First boot was interrupted and the desktop never loads — must the device be reflashed?",
    "zh": "新设备首次开机中断后进不了桌面，是否只能重新刷机？"
   },
   "a": {
    "en": "Connect a keyboard and press Ctrl+Alt+F3 to switch to the text login screen, then check whether a login prompt appears.\n\nIf the system has booted but has no usable account or the graphical interface is broken, the usual fix is to reflash the system following the official Seeed guide.\n\nIf the device holds important data, confirm whether a backup is needed before flashing: flashing erases the data on the target system disk.",
    "zh": "先连接键盘，尝试按 Ctrl+Alt+F3 切换到文本登录界面，观察是否出现 login 提示。\n\n如果系统已经启动但没有可用账户或图形界面异常，通常建议按 Seeed 官方教程重新刷写系统。\n\n如果设备里已有重要数据，刷机前必须先确认是否需要备份；刷机会清空目标系统盘数据。"
   },
   "meta": []
  },
  {
   "id": "device-boot-into-the-uefi-rescue-f7b381",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "Why does the device boot into the UEFI rescue shell with a black screen and no serial log?",
    "zh": "升级后或刚开封开机进 UEFI/救援终端，黑屏且串口无日志，什么原因？"
   },
   "a": {
    "en": "The factory system was likely never flashed or is corrupted. Contact after-sales for an RMA.",
    "zh": "疑似出厂系统未烧录或已损坏，需联系售后返修处理。"
   },
   "meta": []
  },
  {
   "id": "screen-stays-black-but-wi-fi-or-866f9c",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "The screen stays black but Wi-Fi or SSH still responds — how do I narrow down the cause?",
    "zh": "设备开机后黑屏，但 Wi-Fi 或 SSH 仍可连接，如何判断问题所在？"
   },
   "a": {
    "en": "First establish whether the system has booted: try an SSH login, or log in over the serial console and read the logs; switching TTY also works.\n\nIf the system is reachable, focus on display output, desktop services, resolution and peripherals. If it is not reachable, continue from the boot log.\n\n**Related link:**\n\n- [System log guide](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)",
    "zh": "先判断系统是否已经启动：尝试 SSH 登录，或用串口登录查看日志；也可切换 TTY。\n\n若能进入系统，重点排查显示输出、桌面服务、分辨率和外设；若无法进入，则按启动日志继续定位。\n\n**相关链接：**\n\n- [系统日志教程](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)"
   },
   "meta": []
  },
  {
   "id": "recover-a-device-that-no-longer-c997fa",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "How do I recover a device that no longer boots after apt upgrade?",
    "zh": "执行 apt upgrade 后设备无法开机，怎么恢复？"
   },
   "a": {
    "en": "apt upgrade updates the kernel and other critical components, which can break boot.\n\nTo recover, reflash the system following the official Seeed guide. Confirm the device model and the target JetPack version before flashing.\n\nFlashing guide: [flashing guide](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/)\n\nDo not run sudo apt upgrade on Jetson: system updates can cause boot failures, Ethernet port failures and hangs at shutdown.",
    "zh": "apt upgrade 会更新内核等关键组件，可能导致启动异常。\n\n恢复方法：参考 Seeed 官方教程重新刷写系统。刷机前确认设备型号和目标 JetPack 版本。\n\n刷机教程：[flashing guide](https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/)\n\n不要在 Jetson 上执行 sudo apt upgrade 命令，系统更新可能导致启动异常、以太网口异常、关机卡住等问题。"
   },
   "meta": []
  },
  {
   "id": "fix-a-device-stuck-at-a-562794",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "How do I fix a device stuck at a kernel panic on boot?",
    "zh": "开机卡在 Kernel panic 界面，怎么处理？"
   },
   "a": {
    "en": "The device hangs at `Kernel panic - not syncing: Attempted to kill init!`, most likely a mismatch between the UEFI version and the filesystem version. This is common after flashing the official system with SDK Manager and then overwriting it with a third-party course image.\n\nReflash a complete system with SDK Manager. For a third-party course image, ask the course vendor for the correct flashing procedure; the hardware is usually fine.",
    "zh": "开机卡在 `Kernel panic - not syncing: Attempted to kill init!` 通常由 UEFI 版本与文件系统版本不匹配导致，常见于使用 SDK Manager 刷写官方系统后，又覆盖烧录了第三方教案系统的情况。\n\n处理建议：使用 SDK Manager 重新烧录完整系统。如果是第三方教案系统，建议咨询教案供应商获取正确的烧录方法。硬件通常没有问题。"
   },
   "meta": []
  },
  {
   "id": "fix-a-device-that-will-not-3a53f9",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "How do I fix a device that will not boot after resizing the disk?",
    "zh": "磁盘扩容后设备无法启动，怎么修复？"
   },
   "a": {
    "en": "The resize may have affected the partitions the boot process relies on. Try the following:\n\n1. Connect a keyboard, power-cycle the device and hold F11 to enter the UEFI menu;\n2. In the UEFI boot device selection screen, manually select the matching SSD (for example a Fanxiang SSD);\n3. If it still does not boot, reselect L4T boot mode following the NVIDIA UEFI documentation: [NVIDIA UEFI guide](https://docs.nvidia.com/jetson/archives/r36.2/DeveloperGuide/SD/Bootloader/UEFI.html#customizing-the-default-boot-mode-in-the-uefi-menu)\n\nIf none of these work, reflash the system and set the system partition to the maximum size during flashing.",
    "zh": "扩容操作可能影响到系统启动相关的分区。可尝试以下方法修复：\n\n1. 连接键盘，设备重新上电后持续按 F11，进入 UEFI 页面；\n2. 在 UEFI 启动设备选择界面中，手动选择对应的 SSD（如梵想 SSD）；\n3. 若仍无法启动，参考 NVIDIA UEFI 文档重新选择 L4T 启动模式：[NVIDIA UEFI guide](https://docs.nvidia.com/jetson/archives/r36.2/DeveloperGuide/SD/Bootloader/UEFI.html#customizing-the-default-boot-mode-in-the-uefi-menu)\n\n若以上方法均无效，建议重新刷写系统，刷机时直接将系统分区调整至最大。"
   },
   "meta": []
  },
  {
   "id": "restore-an-ethernet-port-that-stops-6652c9",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "How do I restore an Ethernet port that stops working after a kernel upgrade?",
    "zh": "内核升级后某个以太网口没有数据，怎么恢复？"
   },
   "a": {
    "en": "This is generally caused by running the kernel upgrade command (apt upgrade), not by a hardware fault.\n\nRecovery: reflash the system.\n\nEthernet driver checks:\n```sh\nsudo lspci -vvv -s 0007:01:00.0\nsudo lspci -vvv -s 0007:00:00.0\nmodinfo lan743x\nethtool -i enP7p1s0\n```\nCompare the NIC driver against a working device first, and reflash only once a driver-layer problem is confirmed.",
    "zh": "该情况一般是执行内核升级命令（apt upgrade）导致的，并非硬件故障。\n\n恢复方法：重新刷写系统。\n\n网卡驱动排查：\n```sh\nsudo lspci -vvv -s 0007:01:00.0\nsudo lspci -vvv -s 0007:00:00.0\nmodinfo lan743x\nethtool -i enP7p1s0\n```\n先与正常设备对比网卡驱动，确认是驱动层问题后再重刷。"
   },
   "meta": []
  },
  {
   "id": "gui-fails-to-load-and-the-39b7fb",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "The GUI fails to load and the LAN LED stays dark — how do I troubleshoot?",
    "zh": "图形界面无法加载、LAN 口指示灯不亮，怎么排查？"
   },
   "a": {
    "en": "Troubleshooting steps:\n\n1. Unplug peripherals such as the mouse and keyboard, then power-cycle the device;\n2. Check whether the relevant network settings are enabled;\n3. Get the system log following the official Seeed guide: [system log guide](https://wiki.seeedstudio.com/cn/get_the_system_log_of_recomputer_j30_and_j40/), then copy the log to identify the exact cause.\n\nIf the system log cannot be obtained either, reflashing may be required.",
    "zh": "排查步骤：\n\n1. 先拔掉鼠标键盘等外设，重新上电试试；\n2. 检查相关网络设置是否打开；\n3. 参考 Seeed 官方教程获取系统日志：[system log guide](https://wiki.seeedstudio.com/cn/get_the_system_log_of_recomputer_j30_and_j40/)，拷贝日志分析具体原因。\n\n如果系统日志也无法获取，可能需要重新刷机。"
   },
   "meta": []
  },
  {
   "id": "booting-straight-into-the-startup-menu-9b454c",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "Does booting straight into the startup menu mean the SSD is empty?",
    "zh": "开机直接进入启动菜单，是否说明 SSD 是空的？"
   },
   "a": {
    "en": "Booting straight into the startup menu usually means the SSD has no bootable system or the boot configuration is not set up correctly. First select the first entry (Boot from SD Card) and see whether the system starts. If the selection only refreshes the page, the SSD indeed has no flashed system. If the SSD is known to hold a flashed system, the boot configuration is likely wrong; reflash following the official Seeed guide.",
    "zh": "开机直接进入启动菜单，通常说明 SSD 上没有可启动的系统或系统引导未正确配置。可以先尝试选择第一个选项（Boot from SD Card）启动，看是否能进入系统。如果选择后只是刷新页面，说明 SSD 确实没有烧录系统。如果已确认 SSD 中已烧录好系统，可能是引导配置问题，建议参考 Seeed 官方教程重新刷写系统。"
   },
   "meta": []
  },
  {
   "id": "device-stops-at-boot-after-an-c8f9c0",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "The device stops at boot after an SSD is installed — what should I check?",
    "zh": "装上 SSD 后进不去系统，一直卡住怎么办？"
   },
   "a": {
    "en": "The SSD gold-finger contacts may not be making good contact. Remove and reseat the SSD and make sure the contacts are clean and fully seated.\n\nIf several devices show the same problem, check SSD and device compatibility and contact first.\n\nIf reseating does not help, install the SSD in another working device to rule out a faulty SSD.",
    "zh": "可能是 SSD 金手指接触不良。可以尝试重新插拔 SSD，确保金手指接触良好。\n\n如果多块设备出现相同问题，优先排查 SSD 与设备的兼容性和接触问题。\n\n若重新插拔后仍无法解决，可尝试将 SSD 安装到其他正常设备上测试，排除 SSD 本身故障。"
   },
   "meta": []
  },
  {
   "id": "device-hangs-at-the-boot-screen-67f12a",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "The device hangs at the boot screen after a repair — what can be tried?",
    "zh": "设备维修后一直卡在启动界面怎么办？"
   },
   "a": {
    "en": "This is a known JetPack issue. Try restarting several times, or unplugging and replugging power a few times.\n\nIf repeated restarts do not help, reflash the system following the official Seeed guide.",
    "zh": "这是 JetPack 的已知问题。可以尝试重启几次，或重新插拔电源几次。\n\n如果多次重启仍无法解决，建议按 Seeed 官方教程重新刷写系统。"
   },
   "meta": []
  },
  {
   "id": "jetson-will-not-power-on-and-3d1059",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "Jetson will not power on and the LED is dark — is the power jack at fault?",
    "zh": "Jetson 突然无法启动、指示灯不亮，是不是电源接口的问题？"
   },
   "a": {
    "en": "Measure the DC output of the power adapter with a multimeter. If the adapter is fine, the Jetson carrier board may be damaged.\n\nCross-test with the adapter of another working Jetson device to rule out an adapter fault.\n\nIf the carrier board is confirmed faulty, contact after-sales for an RMA.",
    "zh": "先用万用表测量电源适配器的 DC 口输出是否正常。如果适配器没问题，可能是 Jetson 载板坏了。\n\n可以用另一台正常的 Jetson 设备的适配器做交叉测试，排除适配器问题。\n\n确认载板故障后，可联系售后返厂维修。"
   },
   "meta": []
  },
  {
   "id": "capture-boot-error-logs-from-a-0ead99",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "How do I capture boot error logs from a device that will not start?",
    "zh": "设备上电后无法开机，如何抓取启动报错日志？"
   },
   "a": {
    "en": "Connect the serial console following the official Seeed guide, then capture the boot error log from the serial terminal.\n\nSerial connection guide: [serial console guide](https://wiki.seeedstudio.com/recomputer_jetson_super_hardware_interfaces_usage/#usb-20-type-c-port)\n\nContinue diagnosing from the error messages in the log. If an SSD fault previously caused a boot failure, check the SSD first.",
    "zh": "按 Seeed 官方教程连接串口，进入串口终端抓取启动过程中的报错日志。\n\n串口连接教程参考：[serial console guide](https://wiki.seeedstudio.com/recomputer_jetson_super_hardware_interfaces_usage/#usb-20-type-c-port)\n\n获取日志后按报错内容继续定位。如果此前出现过 SSD 故障导致无法开机的情况，优先排查 SSD 是否正常。"
   },
   "meta": []
  },
  {
   "id": "black-screen-with-a-blinking-cursor-daf382",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "Black screen with a blinking cursor after a UUID error on boot — how do I fix it?",
    "zh": "开机报 UUID 错误后黑屏、左上角光标闪烁怎么办？"
   },
   "a": {
    "en": "initrd may have been updated by mistake. Reflashing the system is the recommended fix.\n\nConfirm the device model and the target JetPack version before flashing, then reflash following the official Seeed guide.\n\nOfficial UUID troubleshooting guide: [UUID issue guide](https://wiki.seeedstudio.com/cn/deal_the_issue_of_UUID/)",
    "zh": "可能是 initrd 被误更新导致。建议直接重新刷写系统解决。\n\n刷机前确认设备型号和目标 JetPack 版本。按 Seeed 官方教程重新刷写。\n\n官方 UUID 问题处理教程：[UUID issue guide](https://wiki.seeedstudio.com/cn/deal_the_issue_of_UUID/)"
   },
   "meta": []
  },
  {
   "id": "power-be-cut-when-shutdown-hangs-62dc68",
   "cat": "boot",
   "src": "kb",
   "q": {
    "en": "Can power be cut when shutdown hangs, and how are apt upgrade problems fixed?",
    "zh": "关机卡住能否直接断电？apt upgrade 引起的问题怎么处理？"
   },
   "a": {
    "en": "Industrial-grade Jetson devices can be powered off by unplugging. If shutdown hangs, the log stopping at that point usually proves the system has already shut down and only the peripherals still have power, so unplugging is safe.\n\nAlternatively, unplug and replug power, then run sudo poweroff in a terminal to see whether the system shuts down cleanly.\n\nAvoid sudo apt upgrade: automatic updates can break the system (hangs at shutdown, failure to boot). If an update has already caused problems, reflash.",
    "zh": "Jetson 行业级设备可以直接拔电源关机。若关机时卡住，日志跑到该位置通常证明系统已关机，只是相关外设未断电，直接拔电源即可。\n\n也可尝试重新插拔电源后，在终端执行 sudo poweroff 命令查看系统能否正常关闭。\n\n尽量不要执行 sudo apt upgrade 命令，自动更新可能导致系统异常（如关机卡住、无法启动等）。如已因更新导致问题，建议重新刷机。"
   },
   "meta": []
  },
  {
   "id": "wiki-system-log",
   "cat": "boot",
   "src": "wiki",
   "q": {
    "en": "How do I pull the system log from a reComputer J30 or J40?",
    "zh": "如何获取 reComputer J30/J40 的系统日志？"
   },
   "a": {
    "en": "Use the serial console on the Type-C port to capture the full boot log, including messages that never reach the display. Full guide: [system log for J30/J40](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/).",
    "zh": "通过 Type-C 口的串口控制台可以抓取完整启动日志，包括不会输出到显示器的信息。完整教程：[获取 J30/J40 系统日志](https://wiki.seeedstudio.com/cn/get_the_system_log_of_recomputer_j30_and_j40/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/"
  },
  {
   "id": "wiki-apt-upgrade-crash",
   "cat": "boot",
   "src": "wiki",
   "q": {
    "en": "The system crashes, will not boot or loses peripherals after sudo apt-get upgrade.",
    "zh": "执行 sudo apt-get update && sudo apt-get upgrade 后，系统崩溃、无法启动、黑屏或外设驱动丢失。"
   },
   "a": {
    "en": "Do **not** run `apt upgrade` on custom or third-party carrier boards, and avoid scripts or GUI updaters that call it. Debian packages on the NVIDIA server do not account for Seeed's board design, so a forced upgrade can make the device unbootable. Recover by reflashing JetPack with the guide for your board.",
    "zh": "**不要**在自定义/第三方载板上执行 `apt upgrade`，也要避免运行包含 apt upgrade 的脚本或 Ubuntu 图形化更新工具。NVIDIA 服务器上的 Debian 软件包并未考虑 Seeed 载板的设计，强制升级可能导致设备无法启动。恢复方式是按对应产品的教程重新刷写 JetPack。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/cn/deal_the_issue_of_UUID/"
  },
  {
   "id": "wiki-ssd-boot-jetpack5",
   "cat": "boot",
   "src": "wiki",
   "q": {
    "en": "Why does the system sometimes fail to boot from the SSD after flashing?",
    "zh": "为什么刷机完成后，系统有时无法从 SSD 启动？"
   },
   "a": {
    "en": "This happens on JetPack 5 with certain SSDs and is documented by NVIDIA. Work through the steps in the guide: [SSD boot issue on JetPack 5](https://wiki.seeedstudio.com/issue_of_jetpack5_failing_to_boot_from_certain_ssd/).",
    "zh": "该问题出现在 JetPack 5 搭配部分 SSD 型号时，NVIDIA 已有官方说明。按教程步骤处理：[JetPack 5 从 SSD 启动失败](https://wiki.seeedstudio.com/cn/issue_of_jetpack5_failing_to_boot_from_certain_ssd/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/issue_of_jetpack5_failing_to_boot_from_certain_ssd/"
  },
  {
   "id": "wiki-apt-upgrade-why",
   "cat": "boot",
   "src": "wiki",
   "q": {
    "en": "Why can't I run apt upgrade on reComputer or reServer?",
    "zh": "为什么不能在 reComputer/reServer 上执行 apt upgrade？"
   },
   "a": {
    "en": "The kernel and drivers on **reComputer/reServer** are customized. `apt upgrade` can replace kernel and driver packages with NVIDIA's stock ones and break compatibility, so do not run it on any third-party Jetson platform. Pin the packages instead:\n\n```bash\nsudo apt-mark hold <package-name>\n\n### For example:\nsudo apt-mark hold nvidia-l4t-core\n```",
    "zh": "**reComputer/reServer** 的内核与驱动是定制版本。执行 `apt upgrade` 会把内核与驱动相关包替换成 NVIDIA 官方版本，破坏兼容性，因此不要在任何第三方 Jetson 平台上执行。可以改用锁定包版本的方式：\n\n```bash\nsudo apt-mark hold <package-name>\n\n### For example:\nsudo apt-mark hold nvidia-l4t-core\n```"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/upgrade_software_packages_for_jetson/"
  },
  {
   "id": "wiki-uuid-recovery",
   "cat": "boot",
   "src": "wiki",
   "q": {
    "en": "Jetson reports a UUID error at boot and drops into the recovery terminal — I changed nothing.",
    "zh": "没有修改过内核相关内容，但启动时报 UUID 错误并进入恢复终端。"
   },
   "a": {
    "en": "A UUID error at boot usually comes from a regenerated initrd or an interrupted update, not from a hardware fault. Work through the guide: [UUID issue at boot](https://wiki.seeedstudio.com/deal_the_issue_of_UUID/).",
    "zh": "启动时的 UUID 错误通常来自 initrd 被重新生成或更新中断，而不是硬件故障。按教程处理：[启动 UUID 问题](https://wiki.seeedstudio.com/cn/deal_the_issue_of_UUID/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/deal_the_issue_of_UUID/"
  },
  {
   "id": "gst-inspect-1.0-nvarguscamerasrc-is-ad2a46",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "gst-inspect-1.0 nvarguscamerasrc is missing after flashing a clean image. What now?",
    "zh": "烧录纯净版系统后 gst-inspect-1.0 nvarguscamerasrc 命令没有了怎么办？"
   },
   "a": {
    "en": "The command is available on the clean image. If a USB device cannot be detected, the flash usually did not complete: enter recovery mode and reflash the NVIDIA official clean image. When flashing from a virtual machine, check USB passthrough.",
    "zh": "纯净版系统下该命令可用；识别不了 USB 多为刷机没刷好，进 recovery 重刷 NVIDIA 官方纯净版；虚拟机刷机需检查 USB 直通。"
   },
   "meta": []
  },
  {
   "id": "depth-artifacts-or-a-dead-right-ee2cd7",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "Do depth artifacts or a dead right eye on ZED X Nano mean the camera is incompatible?",
    "zh": "reComputer J4012 + GMSL2 扩展板接 ZED X Nano，深度图异常是否说明不兼容？"
   },
   "a": {
    "en": "The official tutorial is available: [ZED X GMSL camera guide](https://wiki.seeedstudio.com/zed_x_gmsl_cameras_on_recomputer_robotics/). ZED X cameras are supported on reComputer Robotics through the GMSL2 expansion board.",
    "zh": "官方教程已发布：[ZED X GMSL 相机接入教程](https://wiki.seeedstudio.com/zed_x_gmsl_cameras_on_recomputer_robotics/)。\n\n支持 ZED X + GMSL2 扩展板接入 reComputer Robotics。"
   },
   "meta": [
    {
     "en": "reComputer J4012 + GMSL2 expansion board",
     "zh": "reComputer J4012 + GMSL2 扩展板"
    }
   ]
  },
  {
   "id": "max96712-porta-over-4-lane-csi-why-6cad81",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "MAX96712 PortA over 4-lane CSI: why can't NVIDIA be configured for 4 lanes?",
    "zh": "MAX96712 PortA 接 4-lane CSI 时，NVIDIA 端为什么配不出 4-lane？"
   },
   "a": {
    "en": "The NVIDIA platform has a hardware lane restriction: only the clock lane of CSI0 and CSI2 supports 4-lane reception, and CSI3 runs at most 2 lanes. If the MAX96712 PortA clock lane is wired to CSI3 on the NVIDIA module, the existing wiring cannot achieve 4 lanes, and the clock lane must be moved to CSI0 or CSI2.",
    "zh": "NVIDIA 平台硬件架构存在通道限制：只有 CSI0 和 CSI2 的时钟通道支持 4-lane 接收，CSI3 最多只能跑 2-lane。如果 MAX96712 PortA 的 clock lane 接到了 NVIDIA 的 CSI3 上，现有布线无法实现 4-lane，需要调整硬件连接将 clock lane 接到 CSI0 或 CSI2。"
   },
   "meta": [
    {
     "en": "MAX96712 deserializer + CSI",
     "zh": "MAX96712 解串器 + CSI"
    }
   ]
  },
  {
   "id": "yolo-on-a-gmsl-camera-takes-f3afa3",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "YOLO on a GMSL camera takes nearly 1000 ms per frame. How can it be optimized?",
    "zh": "GMSL 相机跑 YOLO 每帧处理耗时接近 1000ms，如何优化？"
   },
   "a": {
    "en": "First confirm the GPU is actually working: check GPU utilization with jtop or nvjpeg. If the camera itself is fine (FPS > 50 without YOLO), the bottleneck is usually preprocessing. Split the preprocessing steps for debugging and print timestamps step by step to find whether resize or data movement dominates. Avoid unnecessary copy operations when handling image objects.",
    "zh": "首先确认 GPU 是否真正在工作（jtop 或 nvjpeg 检查 GPU 利用率）。如果摄像头本身没问题（不跑 YOLO 时 FPS > 50），问题通常在预处理环节。建议将预处理步骤拆分 debug，逐步打印时间戳，定位是 resize 耗时还是数据搬运耗时。注意处理 image 对象时避免不必要的 copy 操作。"
   },
   "meta": [
    {
     "en": "GMSL camera + YOLO",
     "zh": "GMSL 相机 + YOLO"
    }
   ]
  },
  {
   "id": "verify-the-isx031-sensor-driver-on-bf9efb",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "How do I verify the ISX031 sensor driver on Jetson, and why does jetson-io crash?",
    "zh": "如何确认 Jetson 上的 ISX031 传感器驱动已配置好？jetson-io 闪退怎么办？"
   },
   "a": {
    "en": "A jetson-io crash usually means the device tree has a problem. To confirm the driver works, open the camera (for example through v4l2 or a GUI tool): if it opens, the driver is fine. Note that even when the camera module model is the same, lenses and camera parameters differ between vendors and can cause compatibility issues. Only Senyun and Aobi cameras have been tested so far; cameras from other vendors are untested and their behavior is unconfirmed. To install a driver for a specific camera, obtain the matching driver and installation support from the camera vendor.",
    "zh": "jetson-io 闪退通常是设备树（Device Tree）有问题。确认驱动是否 OK 的方法：如果能打开摄像头（如通过 v4l2 或 GUI 工具），说明驱动正常。需要注意的是，虽然摄像头模组型号相同，但不同厂家的镜头和摄像头参数可能不同，可能导致兼容性问题。Seeed 目前只测试过森云和奥比的摄像头，其他厂商相机未测试过，不确定效果。如需安装特定摄像头驱动，建议联系摄像头厂家获取对应的驱动和安装支持。"
   },
   "meta": [
    {
     "en": "ISX031 sensor driver",
     "zh": "ISX031 传感器驱动"
    }
   ]
  },
  {
   "id": "usb-camera-negotiates-only-480m-on-0efadb",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "A USB camera negotiates only 480M on a USB 2.0 port. How do I troubleshoot it?",
    "zh": "USB 相机挂载到 USB 2.0 接口导致速率只有 480M，如何排查？"
   },
   "a": {
    "en": "Run `lsusb -t` in a terminal to see the negotiated speed of the USB device. If the camera shows 480M (USB 2.0) instead of 10000M (USB 3.x), it is attached to a USB 2.0 port. Jetson devices have both USB 2.0 and 3.x ports, so confirm the camera is plugged into the correct one. Plugging a USB 3.0 flash drive into the same port is a useful test to rule out peripheral enumeration issues.",
    "zh": "在终端执行 `lsusb -t` 查看 USB 设备挂载的速率。如果相机显示 480M（USB 2.0）而不是 10000M（USB 3.x），说明相机挂载到了 USB 2.0 口上。Jetson 设备上同时有 USB 2.0 和 3.x 接口，需要确认相机插在正确的接口上。可以用一个 USB 3.0 的 U 盘插入同一接口测试，排除是否是外围设备扫描检测的问题。"
   },
   "meta": [
    {
     "en": "USB camera",
     "zh": "USB 相机"
    }
   ]
  },
  {
   "id": "iq-layer-and-do-custom-mipi-f03b97",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "What is the IQ layer, and do custom MIPI cameras need one?",
    "zh": "什么是 IQ 层？定制 MIPI 摄像头需要 IQ 层吗？"
   },
   "a": {
    "en": "The IQ (image quality) layer is an intermediate stage that adjusts white balance, color saturation, auto exposure and similar parameters. Images that skip IQ processing look poor. Seeed is an NVIDIA Elite partner and can design and customize hardware, enclosure and software, including IQ layer tuning. Custom requirements can be sent by email to Seeed for evaluation.",
    "zh": "IQ 层（Image Quality 层）是调整白平衡、色彩饱和度、自动曝光等参数的中间层级。未经 IQ 层处理的出图效果较差。\n\nSeeed 是 NVIDIA 精英级合作伙伴，可以设计、定制硬件、外观和软件，包括 IQ 层定制。\n\n如有定制需求，可通过邮件将具体需求发送给 Seeed 进行评估。"
   },
   "meta": [
    {
     "en": "custom MIPI camera",
     "zh": "定制 MIPI 摄像头"
    }
   ]
  },
  {
   "id": "which-usb-cameras-are-recommended-e222de",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "Which USB cameras are recommended?",
    "zh": "有没有推荐的 USB 摄像头？"
   },
   "a": {
    "en": "Hikvision USB cameras have good image quality. The Seeed jetson-examples repository includes Ultralytics YOLO samples that can be used to verify camera compatibility.",
    "zh": "海康威视（Hikvision）USB 摄像头质量较好。\n\nSeeed jetson-examples 仓库中有 Ultralytics YOLO 示例，可验证摄像头兼容性。"
   },
   "meta": [
    {
     "en": "USB camera",
     "zh": "USB 相机"
    }
   ]
  },
  {
   "id": "gmsl-camera-shows-a-green-screen-c3a289",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "A GMSL camera shows a green screen after following the tutorial. What should I check?",
    "zh": "GMSL 相机按教程设置后显示绿屏不工作怎么办？"
   },
   "a": {
    "en": "A green screen on a GMSL camera usually comes from a mismatched video stream format or deserializer configuration. Check these areas:\n\n1. Confirm the GMSL camera model matches the deserializer configuration in the tutorial (for example the MAX96712 port configuration).\n\n2. Check the video stream format settings: a green screen often means a color format mismatch, such as a YUV versus RGB conflict.\n\n3. Run `lsusb -t` on the Jetson to check the USB device initialization speed and confirm the camera is recognized correctly.\n\n4. Only Senyun and Aobi cameras have been tested so far; other brands (such as ISX031) may need additional porting.",
    "zh": "GMSL 相机绿屏通常是视频流格式或解串器配置不匹配导致。可排查以下方向：\n\n1. 确认 GMSL 相机型号与教程中的解串器配置是否匹配（如 MAX96712 的 port 配置）。\n\n2. 检查视频流格式设置，绿屏常见于色彩格式不匹配（如 YUV 与 RGB 格式冲突）。\n\n3. 在 Jetson 终端执行 `lsusb -t` 查看 USB 设备初始化速率，确认摄像头是否被正确识别。\n\n4. 目前只测试过森云和奥比的摄像头，其他品牌（如 ISX031）可能需要额外适配。"
   },
   "meta": [
    {
     "en": "GMSL camera",
     "zh": "GMSL 相机"
    }
   ]
  },
  {
   "id": "mipi-camera-is-detected-but-shows-aa833a",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "A MIPI camera is detected but shows no image. How do I troubleshoot it?",
    "zh": "MIPI 摄像头能检测到但无画面，如何排查？"
   },
   "a": {
    "en": "Run `ls /dev/video*` first to confirm the camera is recognized by the system. If the device is detected but there is no image, check whether the inference command is correct and whether the CSI connector is firmly seated. If a MIPI camera never produces an image, switching to a USB camera is an alternative.",
    "zh": "先执行 `ls /dev/video*` 确认摄像头是否被系统识别；若能检测到但无画面，检查推理指令是否正确、摄像头 CSI 接口连接是否牢固。\n\n若 MIPI 摄像头始终无法出图，可考虑更换为 USB 摄像头作为替代方案。"
   },
   "meta": [
    {
     "en": "MIPI camera",
     "zh": "MIPI 摄像头"
    }
   ]
  },
  {
   "id": "get-imx477-camera-output-on-a-f0ca91",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "How do I get IMX477 camera output on a JP 7.2 system?",
    "zh": "JP 7.2 系统下如何获取 IMX477 摄像头画面？"
   },
   "a": {
    "en": "Confirm the carrier board model (for example J4011): the device tree configuration must match the carrier board model. Providing the device tree information helps narrow the problem down quickly.",
    "zh": "确认载板型号（如 J4011），设备树配置需要与载板型号对应；提供设备树信息有助于快速定位问题。"
   },
   "meta": [
    {
     "en": "reComputer J4011 (JP7.2 + IMX477)",
     "zh": "reComputer J4011（JP7.2 + IMX477）"
    }
   ]
  },
  {
   "id": "isx031c-camera-still-fails-after-setup-6499b0",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "An ISX031C camera still fails after setup and CAN errors appear. What should I do?",
    "zh": "ISX031C 相机按流程配置后仍不工作，且出现 CAN 报错怎么办？"
   },
   "a": {
    "en": "Prefer camera models that Seeed has tested and supports, where driver compatibility is more reliable. The Seeed system image already has common camera drivers preinstalled.\n\nThe CAN error (`mttcan can_put_echo_skb: BUG! echo_skb 0 is occupied`) may come from the CAN transceiver hardware or from the driver layer, and needs further investigation against the transceiver model.\n\nIf a specific driver (such as ISX031) has to be installed through image injection, first confirm the device supports that method.",
    "zh": "建议优先按 Seeed 已测试支持的摄像头型号选购，驱动兼容性更有保障。Seeed 自带系统已预装常见摄像头驱动。\n\nCAN 报错（mttcan can_put_echo_skb: BUG! echo_skb 0 is occupied）可能是 CAN 收发器硬件或驱动层面的问题，需结合 CAN 收发器型号进一步排查。\n\n若需要使用图像注入方式安装特定驱动（如 ISX031），需确认设备是否支持该方式。"
   },
   "meta": [
    {
     "en": "ISX031C camera",
     "zh": "ISX031C 相机"
    }
   ]
  },
  {
   "id": "info-is-needed-to-troubleshoot-camera-03739c",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "What info is needed to troubleshoot camera drivers, and how do I configure jetson-io?",
    "zh": "相机驱动排查需要提供哪些信息？jetson-io 如何配置？"
   },
   "a": {
    "en": "When troubleshooting camera problems, provide the output of these commands: `find /usr -name \"cv2*.so\"`, `python3 -c \"import sys; print(sys.path)\"`, `grep -A20 \"Python 3\" build/CMakeCache.txt`.\n\nCamera drivers are preinstalled in the Seeed system image; if a camera still has no driver, configure jetson-io as described in the tutorial to enable the matching CSI port. Reference: [reComputer J401 getting started](https://wiki.seeedstudio.com/cn/recomputer_jetson_robotics_j401_getting_started/)",
    "zh": "排查相机问题时建议提供以下命令输出：`find /usr -name \"cv2*.so\"`、`python3 -c \"import sys; print(sys.path)\"`、`grep -A20 \"Python 3\" build/CMakeCache.txt`。\n\nSeeed 自带系统已预装摄像头驱动；若相机仍无驱动，先按教程配置 jetson-io 启用对应 CSI 接口。参考：[reComputer J401 入门教程](https://wiki.seeedstudio.com/cn/recomputer_jetson_robotics_j401_getting_started/)"
   },
   "meta": []
  },
  {
   "id": "imx462-csi-camera-is-not-detected-b55366",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "An IMX462 CSI camera is not detected. How do I build its driver?",
    "zh": "IMX462 CSI 摄像头接上后无法识别，如何编译驱动？"
   },
   "a": {
    "en": "IMX219 and IMX477 CSI cameras are supported by default; other models require building the driver yourself and have no official manual. Look for the matching open-source driver on GitHub and try building it on the Jetson; detection is not guaranteed.",
    "zh": "官方默认支持 IMX219 和 IMX477 的 CSI 摄像头，其他型号需自行编译驱动，官方无操作手册。可在 GitHub 查找对应开源驱动并在 Jetson 上编译尝试；官方无法保证一定识别。"
   },
   "meta": [
    {
     "en": "IMX462 CSI camera",
     "zh": "IMX462 CSI 相机"
    }
   ]
  },
  {
   "id": "seeed-cameras-support-raw-data-output-b39a4f",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "Do Seeed cameras support RAW data output?",
    "zh": "Seeed 相机支持 RAW 数据输出吗？"
   },
   "a": {
    "en": "The camera interfaces provided by Seeed do not support RAW format output. If RAW is required, a camera module that supports RAW output has to be sourced separately.",
    "zh": "Seeed 提供的相机接口不支持 RAW 格式输出。如需 RAW，需自行准备支持 RAW 输出的相机模组。"
   },
   "meta": [
    {
     "en": "Seeed cameras",
     "zh": "Seeed 相机"
    }
   ]
  },
  {
   "id": "gmsl-multi-camera-sync-accuracy-be-7c01d3",
   "cat": "camera",
   "src": "kb",
   "q": {
    "en": "How can GMSL multi-camera sync accuracy be verified and measured?",
    "zh": "GMSL 多相机如何验证同步精度？如何量化测试？"
   },
   "a": {
    "en": "A self-test method: point several cameras at the same stopwatch and record video, then put the preview windows on one screen and compare frame sync.",
    "zh": "自测方法：几个相机对着同一个计秒表录视频，把视频预览画面放在同一个屏幕上对比帧同步情况。"
   },
   "meta": []
  },
  {
   "id": "wiki-veye-camera",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "How do I fix the compatibility issue between reComputer and VEYE cameras?",
    "zh": "如何解决 reComputer 与 VEYE 相机之间的兼容性问题？"
   },
   "a": {
    "en": "VEYE MIPI cameras need a device-tree and driver adjustment on reComputer carrier boards. Full guide: [VEYE camera compatibility](https://wiki.seeedstudio.com/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera/).",
    "zh": "VEYE 的 MIPI 相机需要在 reComputer 载板上调整设备树与驱动。完整教程：[VEYE 相机兼容性](https://wiki.seeedstudio.com/cn/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera/)。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera/"
  },
  {
   "id": "wiki-imx477-a603",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "How do I use an IMX477 camera with the A603 carrier board?",
    "zh": "如何在 A603 载板上使用 IMX477 相机？"
   },
   "a": {
    "en": "The A603 needs a camera overlay applied before the IMX477 is detected. Full guide: [IMX477 on A603](https://wiki.seeedstudio.com/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/).",
    "zh": "A603 需要先应用相机 overlay，IMX477 才能被识别。完整教程：[在 A603 上使用 IMX477](https://wiki.seeedstudio.com/cn/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/)。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/"
  },
  {
   "id": "wiki-imx219",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "How do I use an IMX219 camera on a Jetson device?",
    "zh": "如何在 Jetson 设备上使用 IMX219 相机？"
   },
   "a": {
    "en": "Enable the CSI port with jetson-io, then open the camera with `nvarguscamerasrc` or the GStreamer pipeline in the guide. Full guide: [using the IMX219 camera](https://wiki.seeedstudio.com/how_to_use_camera_imx219/).",
    "zh": "先用 jetson-io 启用对应 CSI 接口，再通过 `nvarguscamerasrc` 或教程中的 GStreamer 管线打开相机。完整教程：[使用 IMX219 相机](https://wiki.seeedstudio.com/cn/how_to_use_camera_imx219/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/how_to_use_camera_imx219/"
  },
  {
   "id": "debug-a-j3011-in-headless-mode-a024ef",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "How do I debug a J3011 in headless mode when xrdp fails to connect?",
    "zh": "J3011 无头模式下 xrdp 连接失败，如何用串口线连接调试？"
   },
   "a": {
    "en": "Connect a Type-C data cable to a PC for debugging and set the REC switch to off (on enters recovery/flashing mode). See the [interface usage guide](https://wiki.seeedstudio.com/cn/recomputer_jetson_super_hardware_interfaces_usage/#usb-20-type-c-%E7%AB%AF%E5%8F%A3).",
    "zh": "用 Type-C 数据线连接电脑调试，REC 开关拨到 off 模式（on 会进入恢复/刷机模式）。参考[接口说明文档](https://wiki.seeedstudio.com/cn/recomputer_jetson_super_hardware_interfaces_usage/#usb-20-type-c-%E7%AB%AF%E5%8F%A3)。"
   },
   "meta": [
    {
     "en": "reComputer J3011",
     "zh": "reComputer J3011"
    }
   ]
  },
  {
   "id": "which-connector-should-the-wi-fi-module-3ac9b9",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Which connector should the Wi-Fi module use on a Jetson Orin NX carrier board?",
    "zh": "Jetson Orin NX 载板的 WiFi 模块应装在哪个接口？Key-E 与 Key-B 有什么区别？"
   },
   "a": {
    "en": "The Wi-Fi module goes in the M.2 Key-E slot; a Key-B slot is for 4G/5G modules and cannot be used for Wi-Fi. The Jetson Orin NX carrier board has no standard M.2 Key-E slot, so an onboard Wi-Fi module requires custom soldering. For external Wi-Fi, a USB Wi-Fi adapter works but needs the matching driver.",
    "zh": "WiFi 模块应安装在 M.2 Key-E 接口上；如果看到的是 Key-B 接口，那是用于 4G/5G 模块的，不能用于 WiFi。Jetson Orin NX 载板上没有标准的 M.2 Key-E 插槽，板载 WiFi 模组需要定制焊接。如果需要外接 WiFi，可使用 USB WiFi 适配器，但需要安装对应驱动。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX carrier board",
     "zh": "Jetson Orin NX 载板"
    }
   ]
  },
  {
   "id": "which-ports-must-it-open-for-3cbd39",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Which ports must IT open for the built-in remote access over SSH or VNC?",
    "zh": "Jetson 自带的远程访问（SSH/VNC）需要放通哪些端口？"
   },
   "a": {
    "en": "The default SSH port is 22 (VNC uses 5900); ask IT to allow port 22 (or 5900).",
    "zh": "默认 SSH 端口为 22（VNC 使用 5900）；告知 IT 部门放通 22（或 5900）端口即可。"
   },
   "meta": []
  },
  {
   "id": "ssh-into-a-jetson-over-a-6f9167",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "How do I SSH into a Jetson over a LAN, and does it work on a campus network?",
    "zh": "局域网内如何通过 SSH 连接 Jetson？校园网环境下可以用吗？"
   },
   "a": {
    "en": "On a LAN, connect directly over SSH from PowerShell, with no extra cable needed. Campus networks are usually isolated, so this method does not work there.",
    "zh": "局域网内可通过 PowerShell SSH 直连（无需单独插线）；校园网通常存在隔离，无法使用该方式。"
   },
   "meta": []
  },
  {
   "id": "wi-fi-is-connected-but-there-is-b2210b",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Wi-Fi is connected but there is no internet access. How do I troubleshoot it?",
    "zh": "WiFi 已连接但无法上网，如何排查？"
   },
   "a": {
    "en": "1. Run `ping 114.114.114.114` in a terminal to confirm basic connectivity. If it responds, the network layer is fine and the problem is DNS resolution.\n2. Run `ip route` to check the routing table and confirm the default route.\n3. If pinging an IP works but a domain name fails, DNS resolution is usually the cause. Set DNS manually:\n\n```bash\necho \"nameserver 8.8.8.8\" | sudo tee /etc/resolv.conf\n```\n\nAlso check that the Wi-Fi antenna is attached; without it the signal may be unstable.",
    "zh": "1. 先在终端执行 `ping 114.114.114.114` 确认基础网络连通性。能 ping 通说明网络层正常，问题在 DNS 解析。\n2. 执行 `ip route` 查看路由表，确认默认路由是否正常。\n3. 如果 ping IP 能通但 ping 域名失败，通常是 DNS 解析问题。手动设置 DNS：\n\n```bash\necho \"nameserver 8.8.8.8\" | sudo tee /etc/resolv.conf\n```\n\n另外确认是否安装了 WiFi 天线；未接天线时信号可能不稳定。"
   },
   "meta": []
  },
  {
   "id": "jetson-device-ship-with-a-wi-fi-dc768d",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Does a Jetson device ship with a Wi-Fi module?",
    "zh": "Jetson 设备是否自带 WiFi 模块？"
   },
   "a": {
    "en": "Official Developer Kits include a Wi-Fi module. If the product page does not list Wi-Fi, the module is not included and must be added separately.\n\nThe 8822CE module needs no driver; the 8822BE module requires one.",
    "zh": "官方开发套件（Developer Kit）自带 WiFi 模组。如果产品页面未标明 WiFi，则不包含，需要自行安装 WiFi 模块。\n\n8822CE 模块无需安装驱动；8822BE 模块需要安装驱动。"
   },
   "meta": []
  },
  {
   "id": "sdk-manager-reports-apt-repository-access-3c59d4",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "SDK Manager reports apt repository access failures. What network setup is required?",
    "zh": "SDK Manager 安装时提示 apt 仓库访问失败，需要什么网络条件？"
   },
   "a": {
    "en": "This is usually a network problem. SDK Manager needs to reach NVIDIA's apt repositories, which may not be directly reachable from mainland China, so a proxy is required. Selecting the download only, install later mode downloads the packages first for installation afterwards. Running `sudo apt update` first also checks whether the network works, after which SDK Manager can be reopened and retried.",
    "zh": "这通常是网络问题。SDK Manager 安装过程中需要访问 NVIDIA 的 apt 仓库，国内网络可能无法直接访问，需要配置代理。可以先选择 download only、install later 模式先把包下载完成，后续再安装。也可以先执行 `sudo apt update` 检查网络是否正常，然后重新打开 SDK Manager 重试。"
   },
   "meta": []
  },
  {
   "id": "x11-forwarding-show-no-gui-window-424c37",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Why does X11 forwarding show no GUI window with MobaXterm on Windows?",
    "zh": "Windows 下用 MobaXterm 连接 Jetson，X11 转发弹不出 GUI 窗口怎么办？"
   },
   "a": {
    "en": "MobaXterm supports X11 forwarding, but X11 forwarding must be enabled for the SSH session: tick X11 forwarding in the MobaXterm session settings and make sure the local X server is running (MobaXterm bundles one). If no window appears, check that the `DISPLAY` environment variable is set correctly and that the remote program does not depend on a specific graphics library. Other X11-forwarding tools such as VcXsrv with PuTTY can also be used as an alternative.",
    "zh": "MobaXterm 支持 X11 转发，但需要确认 SSH 连接时 X11 forwarding 已启用。在 MobaXterm 的 Session 设置中勾选 X11 forwarding，并确保本地 X server 已启动（MobaXterm 自带 X server）。如果仍然弹不出窗口，检查环境变量 `DISPLAY` 是否正确设置，以及远程程序是否依赖特定图形库。也可以尝试使用其他支持 X11 转发的工具（如 VcXsrv + PuTTY）作为替代方案。"
   },
   "meta": []
  },
  {
   "id": "access-a-jetson-remotely-without-a-c23d23",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "How can I access a Jetson remotely without a monitor attached?",
    "zh": "Jetson 不接显示器，有什么远程访问的方法？"
   },
   "a": {
    "en": "SSH is the most common remote method and suits command-line work.\n\nFor desktop-level remote access, use an HDMI dummy plug (virtual display) with VNC: the plug makes the system believe a monitor is attached, and the desktop is then reached over VNC.",
    "zh": "SSH 是最常用的远程方式，适合命令行操作。\n\n如果需要桌面级远程访问，可使用 HDMI 诱骗器（虚拟显示器）+ VNC 方案：插入 HDMI 诱骗器欺骗系统认为有显示器连接，再通过 VNC 远程桌面访问。"
   },
   "meta": []
  },
  {
   "id": "jetson-agx-orin-on-jp6.2-have-b6f0cf",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Why does a Jetson AGX Orin on JP6.2 have no internet after Wi-Fi connects?",
    "zh": "Jetson AGX Orin（JP6.2）WiFi 连接后无法上网，如何排查？"
   },
   "a": {
    "en": "First confirm that Wi-Fi is actually connected; a connected status may only mean association with the access point.\n\nCheck that an IP address was obtained: run `ifconfig` and confirm `wlan0` has a valid IP.\n\nPing the gateway and a public IP to separate a DNS problem from a routing problem.\n\nIf the router broadcasts several bands (2.4G/5G), try connecting on another band. Restarting the router may also resolve it.",
    "zh": "先确认 WiFi 是否真正连接成功（显示“已连接”可能只是关联了 AP）。\n\n检查 IP 地址是否正常获取，执行 `ifconfig` 确认 `wlan0` 有有效 IP。\n\n尝试 ping 网关和公网 IP，区分是 DNS 问题还是路由问题。\n\n如果路由器有多个频段（2.4G/5G），尝试切换频段连接。重启路由器也可能解决问题。"
   },
   "meta": [
    {
     "en": "Jetson AGX Orin (JP6.2)",
     "zh": "Jetson AGX Orin（JP6.2）"
    }
   ]
  },
  {
   "id": "failed-docker-image-pull-a-network-13ffd5",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Is a failed Docker image pull a network problem, and does a proxy interfere?",
    "zh": "拉取 Docker 镜像失败是网络问题吗？开启代理会有影响吗？"
   },
   "a": {
    "en": "Docker pull failures are usually a network problem. An enabled proxy can interfere with Docker's network configuration.\n\nCheck that Docker's proxy settings are correct, or disable the proxy and retry.\n\nThe Seeed jetson-examples repository has an Ultralytics YOLO guide: [ultralytics-yolo README](https://github.com/Seeed-Projects/jetson-examples/blob/main/reComputer/scripts/ultralytics-yolo/README.md).",
    "zh": "Docker 拉取失败通常是网络问题。开启代理可能会影响 Docker 的网络配置。\n\n建议检查 Docker 的代理配置是否正确，或尝试关闭代理后重试。\n\nSeeed jetson-examples 仓库提供 Ultralytics YOLO 说明文档：[ultralytics-yolo README](https://github.com/Seeed-Projects/jetson-examples/blob/main/reComputer/scripts/ultralytics-yolo/README.md)"
   },
   "meta": []
  },
  {
   "id": "wi-fi-stutter-intermittently-after-d3caae",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Why does Wi-Fi stutter intermittently after connecting, and how do I check it?",
    "zh": "Jetson 设备 WiFi 连接后出现卡顿，如何排查？"
   },
   "a": {
    "en": "First confirm whether the Jetson itself is at fault: restart the device several times and test Wi-Fi. If Wi-Fi behaves normally after a restart with no stutter, the device itself is probably fine.\n\nA USB-to-TTL module is recommended so system logs can be read for analysis as soon as stutter occurs.\n\nIf the problem cannot be reproduced or resolved, contact after-sales to return the device for inspection.",
    "zh": "先确认 Jetson 设备本身是否有问题：多次重启设备，测试 WiFi 是否正常。如果重启后 WiFi 正常且无卡顿，设备本身可能无问题。\n\n建议购买 USB 转 TTL 模块，遇到卡顿时及时读取系统日志进行分析。\n\n如无法复现且无法解决，可联系售后将设备寄回检测。"
   },
   "meta": []
  },
  {
   "id": "weak-wi-fi-signal-that-cannot-connect-55bbc2",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Does a weak Wi-Fi signal that cannot connect require an antenna?",
    "zh": "WiFi 信号弱连不上，是否需要天线？"
   },
   "a": {
    "en": "A weak signal needs an antenna to strengthen it. Confirm that an antenna is properly attached to the device's antenna connector.",
    "zh": "信号弱时需要搭配天线使用，增强信号。确认设备天线接口是否已接好天线。"
   },
   "meta": []
  },
  {
   "id": "connect-to-a-jetson-nano-with-c33b7a",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "How do I connect to a Jetson Nano with no display and no network configured?",
    "zh": "没有显示屏、未配置网络，如何连接 Jetson Nano？"
   },
   "a": {
    "en": "Connect an Ethernet cable and SSH into the default IP `192.168.55.1` (the default of NVIDIA's official system), then configure wireless networking through a phone hotspot or similar. A serial console connection also works.",
    "zh": "插上网线后通过 SSH 连接默认 IP `192.168.55.1`（NVIDIA 官方系统默认 IP），再通过手机热点等配置无线网络；也可以使用串口连接。"
   },
   "meta": [
    {
     "en": "Jetson Nano",
     "zh": "Jetson Nano"
    }
   ]
  },
  {
   "id": "which-usb-wi-fi-adapter-is-recommended-e4e2a9",
   "cat": "network",
   "src": "kb",
   "q": {
    "en": "Which USB Wi-Fi adapter is recommended?",
    "zh": "有没有好用的 USB 无线网卡推荐？"
   },
   "a": {
    "en": "The M.2 8822CE card is inexpensive and works well; for USB Wi-Fi, choose an adapter built on the 88x2bu chip, which works once its driver is installed.",
    "zh": "推荐 M.2 接口的 8822CE 网卡，便宜好用；USB WiFi 可选搭载 88x2bu 芯片的，安装驱动即可使用。"
   },
   "meta": []
  },
  {
   "id": "wiki-jetpack72-wifi",
   "cat": "network",
   "src": "wiki",
   "q": {
    "en": "How do I restore AX210/AX200 or RTL8852BE Wi-Fi after upgrading to JetPack 7.2?",
    "zh": "升级到 JetPack 7.2 后，如何恢复 AX210/AX200 或 RTL8852BE 等 Wi-Fi 模块？"
   },
   "a": {
    "en": "JetPack 7.2 moves to a newer kernel, so the out-of-tree Wi-Fi drivers must be rebuilt or reinstalled. Full guide: [AX210/AX200/RTL8852BE Wi-Fi on JetPack 7.2](https://wiki.seeedstudio.com/jetpack72_ax210_ax200_wifi_setup_guide/).",
    "zh": "JetPack 7.2 换用了更新的内核，外置 Wi-Fi 驱动需要重新编译或安装。完整教程：[JetPack 7.2 下的 AX210/AX200/RTL8852BE Wi-Fi](https://wiki.seeedstudio.com/cn/jetpack72_ax210_ax200_wifi_setup_guide/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/jetpack72_ax210_ax200_wifi_setup_guide/"
  },
  {
   "id": "bundled-thor-nvme-vs-onboard-nvme-8a9e9a",
   "cat": "storage",
   "src": "kb",
   "q": {
    "en": "Bundled Thor NVMe vs onboard NVMe, and USB install error?",
    "zh": "Thor 开发板附带的 NVMe 卡与板载 NVMe 有区别吗？USB 安装报错怎么办？"
   },
   "a": {
    "en": "The two NVMe cards are identical — one ships with the board, the other is an extra card supplied so storage does not run short. If the system install from a USB stick reports an error and removing the USB leaves only the UEFI shell, install with SDK Manager instead.",
    "zh": "两种 NVMe 卡没有区别，一个是板卡自带的，另一个是为避免存储不够额外赠送的存储卡。如果使用 USB 启动盘安装系统后报错，拔掉 USB 后只能进入 UEFI shell，建议改用 SDK Manager 安装。"
   },
   "meta": [
    {
     "en": "Jetson AGX Thor",
     "zh": "Jetson AGX Thor"
    }
   ]
  },
  {
   "id": "which-nvme-ssd-should-i-add-8b8209",
   "cat": "storage",
   "src": "kb",
   "q": {
    "en": "Which NVMe SSD should I add to a Jetson for more storage?",
    "zh": "Jetson 加装固态硬盘扩容，有推荐的型号吗？"
   },
   "a": {
    "en": "The H01 carrier board takes a 2280 size M.2 NVMe SSD. The recommended drive is the official Seeed SSD, [NVMe M.2 2280 SSD 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html).\n\nNVMe M.2 2280 SSDs from Seagate, Micron and other brands also work; models with a DRAM cache perform better.",
    "zh": "H01 载板的固态硬盘接口为 2280 规格的 M.2 NVMe 固态硬盘。推荐 Seeed 官方固态硬盘：[NVMe M.2 2280 SSD 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)\n\n希捷、镁光等品牌的 NVMe M.2 2280 固态硬盘也可使用，带缓存的型号性能更佳。"
   },
   "meta": [
    {
     "en": "H01 carrier board (M.2 2280 NVMe)",
     "zh": "H01 载板（M.2 2280 NVMe）"
    }
   ]
  },
  {
   "id": "wiki-emmc-space",
   "cat": "storage",
   "src": "wiki",
   "q": {
    "en": "The reComputer eMMC is nearly full after first boot — how do I get space back?",
    "zh": "reComputer 首次开机后 eMMC 剩余空间只有约 2GB，如何解决空间不足？"
   },
   "a": {
    "en": "A shipped reComputer image can leave only about 2 GB free on the eMMC. The wiki walks through freeing that space. Full guide: [eMMC space fix](https://wiki.seeedstudio.com/solution_of_insufficient_space/).",
    "zh": "出厂镜像可能只在 eMMC 上留下约 2GB 空间。Wiki 给出了释放空间的步骤。完整教程：[eMMC 空间不足的解决方案](https://wiki.seeedstudio.com/cn/solution_of_insufficient_space/)。"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/solution_of_insufficient_space/"
  },
  {
   "id": "wiki-exfat-drive",
   "cat": "storage",
   "src": "wiki",
   "q": {
    "en": "How do I mount an exFAT external drive on JetPack 6?",
    "zh": "在 JetPack 6 上如何挂载 exFAT 格式的外置硬盘？"
   },
   "a": {
    "en": "Install the build dependencies, build the exFAT driver from source, then mount the partition manually:\n\n```text\nsudo apt install build-essential autoconf automake libtool pkg-config\nsudo apt install git libfuse-dev\n\ngit clone https://github.com/relan/exfat\ncd exfat\nautoreconf --install\n./configure\nmake\nsudo make install\n\nlsblk   # find the device name of the drive\nsudo mkdir /media/seeed/tmp-exfat\nsudo mount.exfat /dev/sda3 /media/seeed/tmp-exfat/\n```",
    "zh": "先安装构建依赖，从源码构建 exFAT 驱动，再手动挂载分区：\n\n```text\nsudo apt install build-essential autoconf automake libtool pkg-config\nsudo apt install git libfuse-dev\n\ngit clone https://github.com/relan/exfat\ncd exfat\nautoreconf --install\n./configure\nmake\nsudo make install\n\nlsblk   # 确认外置硬盘的设备名\nsudo mkdir /media/seeed/tmp-exfat\nsudo mount.exfat /dev/sda3 /media/seeed/tmp-exfat/\n```"
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/NVIDIA_Jetson/"
  },
  {
   "id": "troubleshoot-a-dead-usb-type-a-port-8621de",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "How do I troubleshoot a dead USB Type-A port and USB hub errors on Jetson?",
    "zh": "Jetson 的 USB Type-A 口无法识别设备、USB Hub 报错，如何排查？"
   },
   "a": {
    "en": "After boot, run sudo dmesg in a terminal and check for USB hub errors; or run sudo dmesg -w, plug in a USB device and watch for a detection message.\n\nIf the log shows the hub restarting repeatedly, it may be a configuration conflict or a hub power issue. Confirm whether the Ethernet port was reconfigured or the device tree modified, and check that the Jetson power supply is normal.\n\nIf troubleshooting does not resolve it, back up important data and re-flash the system; if the fault persists after re-flashing, apply for factory repair.",
    "zh": "系统启动后在终端运行 sudo dmesg 查看是否有 USB Hub 相关报错；或执行 sudo dmesg -w 后插入 USB 设备，观察终端是否有设备识别提示。\n\n若日志显示 Hub 反复重启，可能是配置冲突或 Hub 供电问题。建议确认是否配置过网口或修改过设备树，并检查 Jetson 电源供电是否正常。\n\n若排查后仍无法解决，建议备份重要数据后重新烧录系统；如重刷后仍不行，申请返厂维修。"
   },
   "meta": []
  },
  {
   "id": "four-usb-ports-on-recomputer-super-86a113",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Why do the four USB ports on reComputer Super measure only USB 2.0 speed?",
    "zh": "reComputer Super 的 4 个 USB 口实测只有 USB2.0 速度，是什么原因？"
   },
   "a": {
    "en": "The documentation is correct and the four USB3.2 ports need no configuration. Slow measurements usually come from a USB2.0 cable or an external USB2.0 hub, which drops the rate to 480M. Use a USB3 cable and re-test the speed.",
    "zh": "文档无误，4 口 USB3.2 无需设置；实测慢多为使用 USB2.0 线缆或外接 USB2.0 集线器（速率会降至 480M），请更换 USB3 线缆并测速确认。"
   },
   "meta": [
    {
     "en": "reComputer Super",
     "zh": "reComputer Super"
    }
   ]
  },
  {
   "id": "installing-the-intel-sdk-affect-usb-572014",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Does installing the Intel SDK affect USB serial output on Jetson?",
    "zh": "安装 Intel SDK 是否会影响 Jetson 的 USB 串口输出（已挂载相机和飞控）？"
   },
   "a": {
    "en": "It usually does not affect the serial ports. When several USB serial devices are attached at the same time, watch the bandwidth usage; if problems appear, check USB bandwidth first.",
    "zh": "通常不会影响串口；同时挂载多个 USB 串口设备时需注意带宽占用，出现异常请先检查 USB 带宽。"
   },
   "meta": []
  },
  {
   "id": "where-is-the-pps-pin-on-1d1010",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Where is the PPS pin on the J501 carrier board, and can I use /dev/ttyTHS2?",
    "zh": "J501 载板的 PPS 信号接哪个引脚？串口 /dev/ttyTHS2 可以使用吗？"
   },
   "a": {
    "en": "The J501 main board has two 20pin headers, which must not be confused. See the J501 main board PDF schematic for the PPS signal pin and the serial port locations. The serial port /dev/ttyTHS2 works, but the PPS function has not been tested by Seeed.\n\nJ501 main board PDF: [J501 main board schematic](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J501%20Main%20Board.pdf)",
    "zh": "J501 主板上有两个 20pin 排针，使用时注意区分。PPS 信号引脚和串口接口位置请参考 J501 主板 PDF 原理图。串口 /dev/ttyTHS2 可以使用，但 Seeed 官方未对 PPS 功能进行过测试。\n\nJ501 主板 PDF 资料：[J501 主板原理图](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J501%20Main%20Board.pdf)"
   },
   "meta": [
    {
     "en": "reComputer Robotics J501",
     "zh": "reComputer Robotics J501"
    }
   ]
  },
  {
   "id": "start-the-jetson-can-interface-bc5528",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "How do I start the Jetson CAN interface automatically at boot with a systemd service?",
    "zh": "Jetson 的 CAN 接口如何设置开机自动启动（systemd 服务）？"
   },
   "a": {
    "en": "A systemd service can configure the CAN interface automatically at boot. Create the file /etc/systemd/system/can0.service with the following content:\n\n```Plain Text\n[Unit]\nDescription=CAN0 MTTCAN Interface Auto Start\nAfter=sys-subsystem-net-devices-can0.device\nWants=sys-subsystem-net-devices-can0.device\n\n[Service]\nType=oneshot\nRemainAfterExit=yes\nExecStartPre=/usr/sbin/ip link set can0 down\nExecStartPre=/usr/sbin/ip link set can0 txqueuelen 1024\nExecStart=/usr/sbin/ip link set can0 type can bitrate 500000 restart-ms 100\nExecStartPost=/usr/sbin/ip link set can0 up\nExecStop=/usr/sbin/ip link set can0 down\nRemainAfterExit=yes\n\n[Install]\nWantedBy=multi-user.target\n```\n\nThen run sudo systemctl enable can0.service to enable it at boot. The bitrate 500000 can be changed to suit the application.",
    "zh": "可以通过创建 systemd 服务实现 CAN 接口开机自动配置。创建 /etc/systemd/system/can0.service 文件，内容如下：\n\n```Plain Text\n[Unit]\nDescription=CAN0 MTTCAN Interface Auto Start\nAfter=sys-subsystem-net-devices-can0.device\nWants=sys-subsystem-net-devices-can0.device\n\n[Service]\nType=oneshot\nRemainAfterExit=yes\nExecStartPre=/usr/sbin/ip link set can0 down\nExecStartPre=/usr/sbin/ip link set can0 txqueuelen 1024\nExecStart=/usr/sbin/ip link set can0 type can bitrate 500000 restart-ms 100\nExecStartPost=/usr/sbin/ip link set can0 up\nExecStop=/usr/sbin/ip link set can0 down\nRemainAfterExit=yes\n\n[Install]\nWantedBy=multi-user.target\n```\n\n创建后执行 sudo systemctl enable can0.service 启用开机自启。其中 bitrate 500000 可根据实际需求修改。"
   },
   "meta": []
  },
  {
   "id": "usb-to-serial-supported-out-of-the-box-e5d858",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Is USB-to-serial supported out of the box on Jetson Orin?",
    "zh": "Jetson Orin 接 USB 转串口模块默认支持吗？"
   },
   "a": {
    "en": "USB-to-serial is not supported out of the box on Jetson Orin; a KO module has to be configured and enabled by following the tutorial.\n\nTutorial: [build the KO module for Seeed Jetson](https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/)",
    "zh": "Jetson Orin 接 USB 转串口默认不支持，需要参考教程配置开启 KO 模块。\n\n配置教程：[为 Seeed Jetson 编译 KO 模块](https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/)"
   },
   "meta": []
  },
  {
   "id": "ch340-driver-fail-to-install-on-106feb",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Why does the CH340 driver fail to install on Jetson Orin NX with JetPack 7.2?",
    "zh": "Jetson Orin NX（JetPack 7.2 / Ubuntu 24.04）下 CH340 驱动安装失败怎么办？"
   },
   "a": {
    "en": "JetPack 7.2 does not ship the CH340/CH341 driver by default; the ch341.ko module must be compiled and installed manually, then loaded.\n\nIf the pins (serial, I2C and others) are physically damaged, contact after-sales for repair.",
    "zh": "JetPack 7.2 系统默认不带 CH340/CH341 驱动，需要手动编译安装 ch341.ko 模块，编译后手动加载。\n\n如果引脚（串口、I2C 等）硬件损坏，可联系售后维修。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX (JP7.2 / Ubuntu 24.04)",
     "zh": "Jetson Orin NX（JP7.2 / Ubuntu 24.04）"
    }
   ]
  },
  {
   "id": "connect-devices-with-different-bitrates-to-924e17",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "How do I connect devices with different bitrates to the single CAN port on J4012?",
    "zh": "Jetson J4012 只有一个 CAN 口，如何接入多个不同波特率的设备？"
   },
   "a": {
    "en": "A single CAN port supports only one bitrate. To connect CAN devices with different bitrates, use an external CAN converter module such as CANable over USB, or a CAN bus bridge device that links the different CAN networks together.",
    "zh": "单个 CAN 口只能支持一种波特率，如果需要接入不同波特率的 CAN 设备，可以考虑使用外置 CAN 转换模块（如 CANable）通过 USB 扩展。\n\n也可以使用 CAN 总线桥接设备，将不同波特率的 CAN 网络连接起来。"
   },
   "meta": [
    {
     "en": "reComputer J4012",
     "zh": "reComputer J4012"
    }
   ]
  },
  {
   "id": "jetson-can-bus-hang-when-sending-a22a94",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Why does the Jetson CAN bus hang when sending data, with an mttcan error?",
    "zh": "CAN 总线一发数据就死机（mttcan 报错），如何排查？"
   },
   "a": {
    "en": "The CAN hardware design on Seeed Jetson matches NVIDIA Orin Nano and the software reuses JetPack directly, so it normally does not fail. Investigation covers three areas: 1) hardware design defects in the CAN peripheral; 2) Linux CAN driver issues; 3) CAN transceiver module issues.\n\nStart with sudo dmesg -wT to watch the live log; note the CAN transceiver model and verify it on another device. If the problem persists after several transceivers have been swapped, the first two areas need further investigation.",
    "zh": "Seeed Jetson 的 CAN 硬件设计与 NVIDIA Orin Nano 一致，软件直接复用 JetPack，通常不会有问题。排查时可从三个方面入手：1) CAN 外设硬件设计缺陷；2) Linux CAN 驱动问题；3) CAN 收发器模块问题。\n\n先用 sudo dmesg -wT 查看实时日志；记录 CAN 收发器型号，并在另一台设备上同步验证。若已更换多个收发器问题依旧，需进一步排查前两项。"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano",
     "zh": "Jetson Orin Nano"
    }
   ]
  },
  {
   "id": "uart-debug-act-as-a-normal-uart-bd9cbd",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Can uart-debug act as a normal UART, and how is the industrial Jetson opened?",
    "zh": "uart-debug 接口能否作为普通串口使用？Jetson 工业版如何拆机？"
   },
   "a": {
    "en": "The uart-debug port can in theory be used as a normal UART, but it may have a special function. After booting into the system, check whether another service occupies the port and stop that service before retrying.\n\nTo open the Jetson Orin NX industrial version: there are four screws on the back; remove them, then detach the port bracket and the bottom cover.",
    "zh": "uart-debug 理论上可以作为普通 UART 使用，但该串口可能有特殊功能。开机进入系统后检查该串口是否被其他服务占用，关掉占用服务后再试。\n\nJetson Orin NX 工业版拆机：背面有四颗螺丝，松掉后先拆接口挡板，再拆底盖。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX Industrial",
     "zh": "Jetson Orin NX 工业版"
    }
   ]
  },
  {
   "id": "tx/rx-silkscreen-on-the-can-header-782467",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Does the TX/RX silkscreen on the CAN header matter, and does an SN65HVD230 fit?",
    "zh": "载板 CAN 丝印是 TX/RX 而非 H/L，有影响吗？微雪 SN65HVD230 能适配吗？"
   },
   "a": {
    "en": "The TX/RX silkscreen is only a different breakout labelling and does not affect use. The board currently exposes CAN pins only and cannot be wired directly; an external CAN transceiver is required. A Waveshare SN65HVD230 CAN bus module is compatible.",
    "zh": "丝印 TX/RX 只是引出标注不同，使用不受影响；但板子目前仅引出 CAN 引脚，不能直接接线使用，必须外接 CAN 收发器。微雪 SN65HVD230 CAN 总线通信模块可以适配。"
   },
   "meta": []
  },
  {
   "id": "control-pwm-on-jetson-orin-nano-2a8cf9",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "How do I control PWM on Jetson Orin Nano Super?",
    "zh": "Jetson Orin Nano Super 如何控制 PWM？"
   },
   "a": {
    "en": "No official tutorial is available yet; this blog post shows a working implementation:\n\n[PWM control example](https://blog.csdn.net/shaoyantao123/article/details/147252691)",
    "zh": "官方暂无教程，可参考博客实现调用：\n\n[PWM 控制示例](https://blog.csdn.net/shaoyantao123/article/details/147252691)"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano Super",
     "zh": "Jetson Orin Nano Super"
    }
   ]
  },
  {
   "id": "use-an-hdmi-monitor-with-the-d04882",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Can I use an HDMI monitor with the DP output on reComputer?",
    "zh": "reComputer 的显示输出是 DP 协议，能否使用 HDMI 显示器？"
   },
   "a": {
    "en": "DP is a protocol; an HDMI monitor also displays normally and has been verified in testing. A good-quality USB Type-C dock can be used for the conversion instead. Any general-purpose HDMI monitor works; no specific model is required.",
    "zh": "DP 是协议，使用 HDMI 显示器同样可以正常显示（经实测确认可用）；也可使用质量较好的 USB Type-C 扩展坞转接。选购通用 HDMI 显示器即可，无需指定特定型号。"
   },
   "meta": []
  },
  {
   "id": "choose-a-video-adapter-when-the-1c1352",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "How do I choose a video adapter when the enclosure only has a Type-C port?",
    "zh": "盒子只有 Type-C 接口，视频输出转接方案怎么选？"
   },
   "a": {
    "en": "Adapters and cables work without drivers under Linux. Buy the adapter that matches the device's actual video output port; whether the kit is official does not affect use.",
    "zh": "转接器/线材在 Linux 系统下无需驱动即可使用；根据设备实际的视频输出接口购买对应的转接方案即可，是否为官方套件不影响使用。"
   },
   "meta": [
    {
     "en": "third-party enclosure (Type-C video)",
     "zh": "非官方套件盒子（Type-C 视频）"
    }
   ]
  },
  {
   "id": "where-can-i-find-the-pinout-1695c9",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Where can I find the pinout diagram for AGX Orin 64G on J501?",
    "zh": "AGX Orin 64G（J501）的引脚图在哪里找？"
   },
   "a": {
    "en": "See the J501 robotics kit Wiki: [J501 robotics kit Wiki](https://wiki.seeedstudio.com/cn/ai_robotics_recomputer_j501_robotics_getting_started/)",
    "zh": "参见 J501 机器人套件 Wiki：[J501 机器人套件 Wiki](https://wiki.seeedstudio.com/cn/ai_robotics_recomputer_j501_robotics_getting_started/)"
   },
   "meta": [
    {
     "en": "Jetson AGX Orin / reComputer Robotics J501",
     "zh": "Jetson AGX Orin / reComputer Robotics J501"
    }
   ]
  },
  {
   "id": "jetson-nano-act-as-a-ble-0b62f3",
   "cat": "io",
   "src": "kb",
   "q": {
    "en": "Can Jetson Nano act as a BLE peripheral (GATT server)?",
    "zh": "Jetson Nano 能做蓝牙从机（GATT Server）吗？"
   },
   "a": {
    "en": "BlueZ disables the experimental GATT server interface by default, so the board is best used as a Bluetooth host only. To act as a peripheral, attach an external Bluetooth module. A GATT server can be brought up, but it is awkward to operate and must be reconfigured on every boot.",
    "zh": "BlueZ 默认关闭 GATT-Server 实验接口，建议只作蓝牙主机使用；如需作从机，可接外置蓝牙模块。GATT-Server 可以调通，但操作不便且每次开机需重新配置。"
   },
   "meta": [
    {
     "en": "Jetson Nano (Bluetooth)",
     "zh": "Jetson Nano（蓝牙）"
    }
   ]
  },
  {
   "id": "wiki-spi-nano",
   "cat": "io",
   "src": "wiki",
   "q": {
    "en": "How do I enable SPI on Jetson Nano?",
    "zh": "如何在 Jetson Nano 上启用 SPI 接口？"
   },
   "a": {
    "en": "Enable the SPI controller through jetson-io, then confirm the spidev nodes exist under `/dev`. Full guide: [enable SPI on Jetson Nano](https://wiki.seeedstudio.com/enable_spi_interface_on_jetsonnano/).",
    "zh": "通过 jetson-io 启用 SPI 控制器，然后确认 `/dev` 下已生成对应的 spidev 节点。完整教程：[在 Jetson Nano 上启用 SPI](https://wiki.seeedstudio.com/cn/enable_spi_interface_on_jetsonnano/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/enable_spi_interface_on_jetsonnano/"
  },
  {
   "id": "wiki-ko-module",
   "cat": "io",
   "src": "wiki",
   "q": {
    "en": "The reComputer image is missing a .ko driver module — how do I build it?",
    "zh": "reComputer/reServer 缺少需要的 .ko 驱动模块，如何编译？"
   },
   "a": {
    "en": "Kernel modules must be built against the matching Seeed kernel headers and L4T version, then loaded with `insmod`. Full guide: [building .ko modules for Seeed Jetson](https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/).",
    "zh": "内核模块需要针对对应的 Seeed 内核头文件与 L4T 版本编译，再用 `insmod` 加载。完整教程：[为 Seeed Jetson 编译 .ko 驱动模块](https://wiki.seeedstudio.com/cn/how_to_build_the_ko_module_for_seeed_jetson/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/"
  },
  {
   "id": "wiki-ethercat",
   "cat": "io",
   "src": "wiki",
   "q": {
    "en": "How do I set up EtherCAT communication between Jetson and EtherCAT devices?",
    "zh": "Jetson 如何与 EtherCAT 设备建立通信？"
   },
   "a": {
    "en": "EtherCAT runs over the Gigabit Ethernet port with a real-time patch and the IgH master. Full guide: [EtherCAT on Jetson](https://wiki.seeedstudio.com/how_to_establish_the_ethercat_on_jetson/).",
    "zh": "EtherCAT 通过千兆网口运行，需要实时补丁和 IgH 主站。完整教程：[在 Jetson 上建立 EtherCAT](https://wiki.seeedstudio.com/cn/how_to_establish_the_ethercat_on_jetson/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/how_to_establish_the_ethercat_on_jetson/"
  },
  {
   "id": "jetson-stutters-until-the-peripheral-is-7f88eb",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "Jetson stutters until the peripheral is replaced — is it compatibility?",
    "zh": "Jetson 设备出现卡顿，更换外设后消失，是外设兼容性问题吗？"
   },
   "a": {
    "en": "Stuttering does not always come from the Jetson itself; peripheral compatibility can produce similar symptoms. Swap the peripheral to narrow it down (wired instead of wireless mouse, or a different brand).\n\nIf the Jetson itself checks out and the stutter disappears with the new peripheral, it is a peripheral compatibility issue and the device does not need RMA.",
    "zh": "卡顿不一定来自 Jetson 本身，外设兼容性也可能导致类似现象。可尝试更换外设（如无线鼠标换有线、更换品牌）排查。\n\n若 Jetson 本身排查无问题，且更换外设后卡顿消失，则确认为外设兼容性问题，无需返修设备。"
   },
   "meta": []
  },
  {
   "id": "fit-the-fpc-cable-flat-washer-c5c76a",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "How do I fit the FPC cable, flat washer, module latch and screws?",
    "zh": "装机时排线按不进去、平垫片位置、模组自锁紧和螺丝顺序怎么处理？"
   },
   "a": {
    "en": "The board does not work without the FPC cable connected; the flat washer is the one at the lower left; press the self-locking connector straight down and realign it if it does not catch; screw order is screw - flat washer - enclosure - split washer - spring washer - nut.",
    "zh": "不接排线无法使用；平垫片是左下角那个；自锁紧结构用力向下压、卡不住重新对齐；螺丝顺序为「螺丝-平垫片-外壳-花垫片-弹垫片-螺母」。"
   },
   "meta": []
  },
  {
   "id": "orin-nano-csi-flap-broke-and-d86849",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "Orin Nano CSI flap broke and both CSI ports are unusable — what now?",
    "zh": "Orin Nano 的 CSI 接口黑色翻盖掰断、FPC 插座损坏，两个 CSI 接口都无法使用怎么办？"
   },
   "a": {
    "en": "This connector is a wear item, so seat the cable once and avoid repeated plugging. For repair, either solder a 0.5mm pitch connector yourself or arrange after-sales service. If cameras are swapped often, use a USB camera instead.",
    "zh": "属易损件，插好后避免反复插拔；维修可自行焊接 0.5mm 间距卡座或联系售后；如需频繁更换摄像头，可改用 USB 摄像头。"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano (CSI connector)",
     "zh": "Jetson Orin Nano（CSI 座）"
    }
   ]
  },
  {
   "id": "antenna-replaces-the-original-nv-wireless-499c9a",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "What antenna replaces the original NV wireless antenna?",
    "zh": "NV 原装无线天线丢失或损坏后，应该买什么替代？"
   },
   "a": {
    "en": "Any FPC antenna works: ipex 4th generation connector, 2.4G, with antenna dimensions preferably not smaller than 40×10 mm.",
    "zh": "选用 FPC 天线即可，规格为 ipex 4 代、2.4G，长宽尽量不小于 40×10mm。"
   },
   "meta": []
  },
  {
   "id": "recomputer-j401-jetson-nano-have-a-265d00",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "Do reComputer J401 / Jetson Nano have a 3D enclosure model?",
    "zh": "reComputer J401 / Jetson Nano 是否有 3D 外壳模型？"
   },
   "a": {
    "en": "For an NVIDIA official kit, search for the files in the NVIDIA download center. For a Seeed-built carrier board or system, download the 3D enclosure or mechanical files from the Resources section of the matching Seeed product Wiki.\n\n**Related links:**\n\n- [NVIDIA Embedded Downloads](https://developer.nvidia.com/embedded/downloads)\n- [Seeed NVIDIA Jetson Wiki](https://wiki.seeedstudio.com/NVIDIA_Jetson/)",
    "zh": "如果是 NVIDIA 官方套件，资料可在 NVIDIA 官方下载中心搜索；如果是 Seeed 自研载板或整机，到对应 Seeed 产品 Wiki 的 Resources 部分下载 3D 外壳或机械资料。\n\n**相关链接：**\n\n- [NVIDIA Embedded Downloads](https://developer.nvidia.com/embedded/downloads)\n- [Seeed NVIDIA Jetson Wiki](https://wiki.seeedstudio.com/NVIDIA_Jetson/)"
   },
   "meta": [
    {
     "en": "reComputer J401 / Jetson Nano",
     "zh": "reComputer J401 / Jetson Nano"
    }
   ]
  },
  {
   "id": "install-the-wifi-antenna-if-it-419cbd",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "How do I install the WiFi antenna if it will not press in?",
    "zh": "WiFi 天线如何安装？按不进去怎么办？"
   },
   "a": {
    "en": "To install: line the connector up with the port and press straight down firmly with your thumb.\n\nIf it will not seat, check the following:\n\n1. Make sure the antenna is aligned with the port and not tilted;\n2. Keep fingernails short, otherwise you cannot apply enough force;\n3. If it still will not seat, remove the WiFi module from the carrier board, fit the antenna, then plug the module back in.",
    "zh": "天线安装方法：对准接口位置，用大拇指垂直用力按压即可。\n\n如果按不进去，检查以下几点：\n\n1. 确保天线对准接口，不要歪斜；\n2. 指甲不要太长，否则无法用力；\n3. 实在按不进去，可先将 WiFi 模块从载板上取下，安装好天线后再插回去。"
   },
   "meta": []
  },
  {
   "id": "j501-enclosure-sold-separately-for-jetson-430cf7",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "Is the J501 enclosure sold separately for Jetson AGX Orin 32G?",
    "zh": "Jetson AGX Orin 32G 的 J501 机箱有单独售卖吗？"
   },
   "a": {
    "en": "The enclosure is not sold separately, but 3D model files are available so it can be 3D printed.",
    "zh": "外壳不单独售卖，但提供 3D 模型文件，可以自行 3D 打印。"
   },
   "meta": [
    {
     "en": "Jetson AGX Orin / reComputer Robotics J501",
     "zh": "Jetson AGX Orin / reComputer Robotics J501"
    }
   ]
  },
  {
   "id": "jetson-orin-nx-16g-robotics-take-e17dad",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "Can Jetson Orin NX 16G Robotics take an RTC battery, and which model?",
    "zh": "Jetson Orin NX 16G Robotics 可以装 RTC 电池吗？电池型号是什么？"
   },
   "a": {
    "en": "The RTC battery is a CR1220 or CR1225, a 3V coin cell.\n\nWith no RTC battery fitted the board still runs normally from the power cable; the only effect is that the clock is not retained across power loss.",
    "zh": "RTC 电池型号为 CR1220 或 CR1225，3V 纽扣电池。\n\n板上未安装 RTC 电池时可直接接电源线使用，不影响正常开机运行，只是断电后无法保持时钟。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX 16G Robotics",
     "zh": "Jetson Orin NX 16G Robotics"
    }
   ]
  },
  {
   "id": "pcie-and-dp-both-dead-could-f0a76f",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "PCIe and DP both dead — could it be gold-finger contact on the module?",
    "zh": "PCIe 和 DP 同时读不到，是否是模组金手指接触不良？"
   },
   "a": {
    "en": "If PCIe and DP fail at the same time, poor contact on the module gold-finger contacts is a likely cause. Reseat the module and make sure the gold fingers sit properly in the socket.\n\nIf PCIe and DP both recover after reseating the module, the cause was gold-finger contact.",
    "zh": "若 PCIe 和 DP 同时异常，可能是模组金手指接触不良导致。可尝试重新拔插模组，确保金手指与插槽接触良好。\n\n重新插好模组后 PCIe 和 DP 均恢复正常，即可确认是金手指接触不良。"
   },
   "meta": [
    {
     "en": "Jetson Orin Nano",
     "zh": "Jetson Orin Nano"
    }
   ]
  },
  {
   "id": "remove-an-nvme-screw-that-will-293e9c",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "How do I remove an NVMe screw that will not come out?",
    "zh": "NVMe 固定螺丝拧不下来怎么办？"
   },
   "a": {
    "en": "Use one size larger screwdriver and the NVMe mounting screw will come out.",
    "zh": "换用大一号的螺丝刀即可拧下 NVMe 固定螺丝。"
   },
   "meta": []
  },
  {
   "id": "pull-the-module-and-is-the-a2edcf",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "How do I pull the module, and is the MX1.25 4-pin fan cable sold?",
    "zh": "核心板怎么拔？MX1.25 4pin 风扇延长线有售吗？"
   },
   "a": {
    "en": "Undo the two mounting screws and the module pulls straight out. The MX1.25 4-pin extension cable is not sold officially; source a suitable cable from a third-party marketplace. The heatsink must match the board model.",
    "zh": "两颗固定螺丝拧下后可直接拔出核心板。官方没有销售 MX1.25 4pin 延长线，需到第三方平台购买合适线材；散热器需按板子型号匹配。"
   },
   "meta": []
  },
  {
   "id": "route-the-antenna-connector-out-of-6232a0",
   "cat": "hardware",
   "src": "kb",
   "q": {
    "en": "To route the antenna connector out of the case, remove the carrier or the heatsink?",
    "zh": "天线接头要穿出机箱，应该拆载板还是拆散热片？"
   },
   "a": {
    "en": "Remove the heatsink only. There is a layer of thermal paste between module and heatsink that may stick them together, so separate them slowly.",
    "zh": "拆散热片即可。模组和散热片之间有一层硅脂，可能会粘在一起，拆卸时动作慢一点。"
   },
   "meta": []
  },
  {
   "id": "device-shows-no-power-what-power-02b433",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "Device shows no power — what power adapter rating does it need?",
    "zh": "设备上电没反应，应该用多大规格的电源适配器？"
   },
   "a": {
    "en": "Check the adapter rating first: Seeed carrier boards generally require a 19-54V power adapter, with the exact figure set by the carrier board purchased.",
    "zh": "先确认适配器规格：Seeed 载板通常需使用 19-54V 的电源适配器，具体以所购载板规格为准。"
   },
   "meta": []
  },
  {
   "id": "jetson-runs-hot-and-stutters-without-a19120",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "Jetson runs hot and stutters without cooling — what should I do?",
    "zh": "Jetson 未加散热时非常烫、运行卡顿，怎么办？"
   },
   "a": {
    "en": "A cooling fan is required. At 100°C core temperature the device stutters and may trigger thermal protection; avoid touching the device before a heatsink is fitted.",
    "zh": "必须加装散热风扇；核心温度达到 100°C 时会出现卡顿并可能触发过热保护，未装散热前避免触摸设备。"
   },
   "meta": []
  },
  {
   "id": "there-a-power-bank-or-ups-2b0d45",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "Is there a power bank or UPS expansion board for Jetson?",
    "zh": "Jetson 有对应的移动电源或 UPS 拓展板吗？"
   },
   "a": {
    "en": "There is currently no official power bank or UPS expansion board.",
    "zh": "目前暂无官方移动电源/UPS 拓展板产品。"
   },
   "meta": []
  },
  {
   "id": "j401-carrier-board-support-12v-input-f945d7",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "Does the J401 carrier board support 12V input, and where are its docs?",
    "zh": "J401 载板支持 12V 供电吗？资料在哪里？"
   },
   "a": {
    "en": "Yes, the J401 carrier board supports 12V power input. J401 documentation is on the [product page](https://www.seeedstudio.com/reComputer-J401-Nano-Bundle-p-6625.html).",
    "zh": "可以，J401 载板支持 12V 供电。J401 资料可查看[产品页](https://www.seeedstudio.com/reComputer-J401-Nano-Bundle-p-6625.html)。"
   },
   "meta": [
    {
     "en": "reComputer J401",
     "zh": "reComputer J401"
    }
   ]
  },
  {
   "id": "maximum-peak-power-of-jetson-orin-68bc16",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "What is the maximum peak power of Jetson Orin NX Super?",
    "zh": "Jetson Orin NX Super 的最大峰值功率是多少？"
   },
   "a": {
    "en": "Jetson Orin NX Super draws up to 40W. Leave headroom when choosing a power supply and size the adapter to the actual load and carrier board specification.",
    "zh": "Jetson Orin NX Super 最大功率 40W；电源选型需预留余量，并根据实际负载与载板规格确定适配器。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX Super",
     "zh": "Jetson Orin NX Super"
    }
   ]
  },
  {
   "id": "orin-nano-be-set-to-40w-5d4892",
   "cat": "power",
   "src": "kb",
   "q": {
    "en": "Can Orin Nano be set to 40W output?",
    "zh": "如何将 Orin Nano 设置为输出 40W 功率？"
   },
   "a": {
    "en": "Orin Nano has a maximum power of 25W and cannot be set to 40W.",
    "zh": "Orin Nano 的最大功率为 25W，无法设置为 40W。"
   },
   "meta": [
    {
     "en": "Orin Nano",
     "zh": "Orin Nano"
    }
   ]
  },
  {
   "id": "which-commands-should-i-run-first-e3b859",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Which commands should I run first when the device lags, loses power or freezes at boot?",
    "zh": "设备开机卡顿、掉电或偶发卡死，先跑哪些命令？"
   },
   "a": {
    "en": "First raise the power limit with the two commands below and check whether the lag or power loss persists:\n\n```bash\nsudo nvpmodel -m 0\nsudo jetson_clocks\n```\n\nIf it still lags, collect the following information:\n\n1. Check CPU and GPU activity in jtop and record a short video;\n2. Export the system log: `sudo dmesg -T > dmesg.log`.\n\nIf the system is completely frozen right after power-on, the mouse and keyboard are unlikely to be at fault. Try setting the monitor input to 1080 manually; if a serial module is available, log in over the serial console first to check whether the system is healthy (see [J30/J40 system log guide](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)).",
    "zh": "先用以下两个命令把功率拉满，观察是否还卡顿、掉电：\n\n```bash\nsudo nvpmodel -m 0\nsudo jetson_clocks\n```\n\n如果还有卡顿，按下面操作收集信息：\n\n1. 用 jtop 看一下 CPU 和 GPU 的工作情况，录一个小视频；\n2. 导出系统日志：`sudo dmesg -T > dmesg.log`。\n\n如果一开机就卡住不能动，鼠标键盘问题不大；显示器尝试手动调成 1080 输入；手边有串口模块的话建议先用串口登录看系统是否正常（参考 [J30/J40 系统日志获取](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)）。"
   },
   "meta": []
  },
  {
   "id": "jetson-official-kernel-support-the-f357f5",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Does the Jetson official kernel support the PREEMPT-RT real-time kernel?",
    "zh": "Jetson 官方内核支持 PREEMPT-RT 实时内核吗？"
   },
   "a": {
    "en": "The Jetson official kernel supports PREEMPT-RT and it can be switched on (see the NVIDIA [Real-Time Kernel](https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/Kernel/RealTimeKernel.html) documentation); a real-time kernel brings system response down to the order of about 10 microseconds, for control scenarios that need high real-time behaviour.",
    "zh": "Jetson 官方内核支持 PREEMPT-RT 并可切换（见 NVIDIA 文档 [Real-Time Kernel](https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/Kernel/RealTimeKernel.html)）；实时内核可将系统响应速度提升至约 10 微秒量级，适用于高实时性控制场景。"
   },
   "meta": []
  },
  {
   "id": "should-i-flash-the-lab-image-b4edcf",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Should I flash the lab image or the clean image?",
    "zh": "应该刷实验版还是纯净版系统？"
   },
   "a": {
    "en": "Flash the clean image. The lab image ships a large set of pre-installed software environments, so only a little space is left after installation; the clean image has far more free space and you can install only the environments you actually need.",
    "zh": "推荐选择纯净版。实验版预装了大量软件环境，安装后剩余空间很少；纯净版空间更充裕，可按需自行安装所需环境。"
   },
   "meta": []
  },
  {
   "id": "coming-from-jp-5.1.3-should-i-31cc94",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Coming from JP 5.1.3, should I flash JP 6.2 or JP 7.2? What about 8822BE/8822CE WiFi?",
    "zh": "从 JP 5.1.3 刷机建议选 JP 6.2 还是 JP 7.2？WiFi 模块要注意什么？"
   },
   "a": {
    "en": "If you have not used Jetson before, start with JP 6.2, which has much more documentation and community support. JP 7.2 requires an Ubuntu 24.04 flashing environment.\n\nOn WiFi modules: 8822CE needs no extra driver; 8822BE does (the WiFi drivers are not interchangeable with CE). If an 8822BE has working Bluetooth but no WiFi, it is usually a driver problem.\n\nAX210/AX200 WiFi module setup on JP 7.2: [AX210/AX200 WiFi setup](https://wiki.seeedstudio.com/cn/jetpack72_ax210_ax200_wifi_setup_guide_bk/)",
    "zh": "如果之前没用过 Jetson，建议先用 JP 6.2，相关资料和社区支持更多。JP 7.2 需要 Ubuntu 24.04 刷机环境。\n\nWiFi 模块方面：8822CE 不需要额外安装驱动；8822BE 需要安装驱动（WiFi 驱动和 CE 不通用）。如果 8822BE 有蓝牙但无 WiFi 反应，通常是驱动问题。\n\nJP 7.2 下 AX210/AX200 WiFi 模块设置教程：[AX210/AX200 WiFi 设置](https://wiki.seeedstudio.com/cn/jetpack72_ax210_ax200_wifi_setup_guide_bk/)"
   },
   "meta": []
  },
  {
   "id": "lab-image-takes-over-160-gb-55bc6e",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "The lab image takes over 160 GB after flashing. How do I free up space?",
    "zh": "实验版镜像刷机后占用 160G 以上空间，如何清理或释放？"
   },
   "a": {
    "en": "The lab image includes a base development environment, development guide source code, models and Docker images, so it occupies a lot of space. To free space, clear the Docker images and the cached HuggingFace models. If the pre-installed environments are not needed, flash the clean image instead and install what you need afterwards. The clean image flashing guide covers the WSL2 command-line method.",
    "zh": "实验版镜像包含基础开发环境、开发指南源码、模型和 Docker 镜像，因此空间占用较大。如需释放空间，主要清理 Docker 镜像和 HuggingFace 缓存模型。如果不需要预装环境，建议直接重刷纯净版系统，后续按需安装。纯净版刷机教程可参考 WSL2 命令行刷写方式。"
   },
   "meta": []
  },
  {
   "id": "orin-nx-16g-standard-module-be-4d3b2f",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Can an Orin NX 16G standard module be flashed to 16G Super, and what are the risks?",
    "zh": "Orin NX 16G 普通版能否通过刷机升级到 16G Super？有什么风险？"
   },
   "a": {
    "en": "Flashing to upgrade is not recommended. The Seeed carrier board has a different video output connector from NVIDIA's official carrier board, with the MIPI interface defined in reverse, so there is no video output after flashing official firmware. The fan power and the voltage the carrier board supplies to the module are also insufficient, so enabling Super mode can cause throttling (it throttles in a 60 C oven test and occasionally at room temperature). Swapping to a 16G Super product is the recommended route. To build a custom flashing image yourself, see the DIY BSP guide.",
    "zh": "不建议直接刷机升级。Seeed 载板与 NVIDIA 官方载板的视频输出口不同，MIPI 接口定义相反，刷官方固件后会没有视频输出。此外风扇功率和载板给模组的电压不够，开 Super 模式可能降频（60 度烤箱测试会降频，常温下偶尔降频）。建议直接更换为 16G Super 产品。如需自行编译定制刷机镜像，可参考 DIY BSP 教程。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX 16GB (standard)",
     "zh": "Jetson Orin NX 16G（普通版）"
    }
   ]
  },
  {
   "id": "there-a-dedicated-jp5-bsp-for-1cc2b6",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Is there a dedicated JP5 BSP for the Super J4102? I want to flash Ubuntu 20.04.",
    "zh": "Super J4102 有专用的 JP5 BSP 吗？想刷 Ubuntu 20.04"
   },
   "a": {
    "en": "Super devices have no JP5-specific BSP, and JP5 does not support Super mode.\n\nThe device ships with Ubuntu 22.04 (JP6 series). To run Ubuntu 20.04, build and modify it yourself from the Seeed open-source code.\n\nSeeed source repository: [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)\n\nJP 6.2 currently has more learning material and JP 7.2 has memory optimisations, so pick the version that fits your needs.",
    "zh": "Super 设备没有 JP5 专用 BSP，JP5 不支持 Super 模式。\n\n设备出厂预装的是 Ubuntu 22.04（JP6 系列）。想刷 Ubuntu 20.04 可以根据 Seeed 开源的源码自行编译修改。\n\nSeeed 源码仓库：[Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)\n\nJP 6.2 目前学习资料较多，JP 7.2 做了内存优化，可根据自身需求选择版本。"
   },
   "meta": [
    {
     "en": "reComputer J4102 (Super)",
     "zh": "reComputer J4102 (Super)"
    }
   ]
  },
  {
   "id": "which-torch/torchvision-version-should-i-f10f8f",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Which torch/torchvision version should I install, and how do I verify CUDA?",
    "zh": "torch/torchvision 该装哪个版本？如何验证 CUDA，能否升级 CUDA？"
   },
   "a": {
    "en": "Install the torch/torchvision build matching the Jetson version as shown in the reComputer-Jetson-for-Beginners tutorial ([PyTorch section](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch)); verify CUDA with `nvcc --version`. Upgrading CUDA or the display driver is not recommended — dependencies must be rebuilt afterwards, so back up first.",
    "zh": "按 reComputer-Jetson-for-Beginners 教程按 Jetson 对应版本装 torch/torchvision（[PyTorch 章节](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch)）；验证 CUDA 用 `nvcc --version`；不建议升级 CUDA/显卡驱动（升级后依赖要重编，先备份）。"
   },
   "meta": []
  },
  {
   "id": "opencv-reports-cuda-support-but-python-1152f9",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "OpenCV reports CUDA support, but Python cannot use it. What should I do?",
    "zh": "OpenCV 显示已安装 CUDA，但 Python 调用时无法使用怎么办？"
   },
   "a": {
    "en": "Leave conda or the virtual environment first and test under the system Python; check the current Python path and interpreter.\n\nIf it does not work inside the virtual environment, confirm that the OpenCV installed in that environment is built with CUDA support.\n\n```bash\nwhich python3\npython3 -c \"import sys; print(sys.executable)\"\n```\n\n**Related links**\n\n- [OpenCV with CUDA example](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.8-OpenCV-with-CUDA)",
    "zh": "先退出 conda / 虚拟环境，在系统 Python 下测试；检查当前 Python 路径和解释器。\n\n如果虚拟环境中不可用，需要确认该环境内安装的 OpenCV 是否带 CUDA 支持。\n\n```bash\nwhich python3\npython3 -c \"import sys; print(sys.executable)\"\n```\n\n**相关链接**\n\n- [OpenCV with CUDA 示例](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.8-OpenCV-with-CUDA)"
   },
   "meta": []
  },
  {
   "id": "install-yolov5-on-the-stock-system-898144",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "How do I install YOLOv5 on the stock system without disturbing the OS environment?",
    "zh": "在官方默认系统里安装 YOLOv5 如何不影响系统环境？"
   },
   "a": {
    "en": "Use the YOLO26 native build, which needs no Docker and has little impact on the system environment.\n\nIf a ROS2 package cannot find YOLO after YOLO was installed in a virtual environment, run the source command to load that virtual environment after building the ROS2 package.\n\nThe Ultralytics YOLO documentation in the Seeed jetson-examples repository is also a useful reference.",
    "zh": "建议使用 YOLO26 native 版本，不需要 Docker，对系统环境影响较小。\n\n如果在虚拟环境中安装 YOLO 后编译 ROS2 包找不到 YOLO，需要在编译 ROS2 包后执行 source 命令加载虚拟环境。\n\n也可以参考 Seeed jetson-examples 仓库中的 Ultralytics YOLO 说明文档。"
   },
   "meta": []
  },
  {
   "id": "jetpack-6.0+-pytorch-install-tutorial-page-cc1445",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "The JetPack 6.0+ PyTorch install tutorial page will not open. Where is an alternative?",
    "zh": "JetPack 6.0+ 安装 PyTorch 的教程页面打不开，替代教程在哪？"
   },
   "a": {
    "en": "Check the device JetPack and CUDA versions with jtop first, then pick the tutorial for the matching package. The SenseCraft AI Lab PyTorch tutorial is an alternative: [PyTorch installation tutorial](https://sensecraft.seeed.cc/ai-lab/zh/tutorials/j/basic-tools-and-getting-started/pytorch)",
    "zh": "先用 jtop 查看设备的 JetPack 和 CUDA 版本，再选择对应的安装包教程；可参考 SenseCraft AI Lab 中文教程：[PyTorch 安装教程](https://sensecraft.seeed.cc/ai-lab/zh/tutorials/j/basic-tools-and-getting-started/pytorch)"
   },
   "meta": []
  },
  {
   "id": "seeed-carrier-board-identical-to-nvidia's-68064d",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Is the Seeed carrier board identical to NVIDIA's P3768 reference carrier board?",
    "zh": "Seeed 载板是否与 NVIDIA 官方 P3768 载板完全一致？"
   },
   "a": {
    "en": "NVIDIA normally does not sell carrier boards separately, only developer kits. A Seeed-designed carrier board is defined by the Wiki, schematics, BSP and interface documentation of the corresponding Seeed product, and it cannot be assumed to match NVIDIA's official carrier board documentation exactly.\n\nNVIDIA's reference design files for its own carrier boards are available on the NVIDIA developer site.",
    "zh": "NVIDIA 通常不单独销售载板，只销售开发套件。Seeed 自研载板以 Seeed 对应产品的 Wiki、原理图、BSP 和接口资料为准，不能默认与 NVIDIA 官方载板资料完全一致。\n\nNVIDIA 官方载板参考设计文件可在 NVIDIA 开发者网站获取。"
   },
   "meta": [
    {
     "en": "Seeed carrier board",
     "zh": "Seeed 自研载板"
    }
   ]
  },
  {
   "id": "mavros-setpoint-without-a-yaw-value-43b51d",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Does a Mavros setpoint without a yaw value default to north, and how do I stop the airframe spinning?",
    "zh": "Mavros setpoint 未设置偏航角时是否默认指向正北？如何避免实机原地旋转？"
   },
   "a": {
    "en": "When yaw is not set explicitly it defaults to north, which makes the real airframe rotate; use angular-velocity control instead, limit the angular velocity or disable yaw (or set yaw in the flight controller parameters). RTK plus GPS improves positioning accuracy.",
    "zh": "未显式设置偏航角时默认朝向正北，会造成实机旋转；建议改用角速度控制、限制角速度或禁用偏航（或在飞控参数中设置偏航）；RTK+GPS 可提升定位精度。"
   },
   "meta": [
    {
     "en": "drone (PX4/Mavros)",
     "zh": "无人机（PX4/Mavros）"
    }
   ]
  },
  {
   "id": "real-time-object-detection-on-a-drone-f41679",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "For real-time object detection on a drone, should I use Mavros or official DDS?",
    "zh": "无人机实时目标检测，选 Mavros 还是官方 DDS？"
   },
   "a": {
    "en": "Choose Mavros for simplicity and ease of use; official DDS is faster and suits multi-drone coordination (it can even work without an onboard computer). With multiple drones, watch the link capacity and data rate, and MAVLink has to be integrated separately.",
    "zh": "简单易用选 Mavros；官方 DDS 更快、适合多机协同（甚至免机载电脑），多机注意通信承载与速率，需单独集成 MAVLink。"
   },
   "meta": [
    {
     "en": "drone onboard link choice",
     "zh": "无人机（机载通信选型）"
    }
   ]
  },
  {
   "id": "deploy-ota-system-updates-on-recomputer-a5db47",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "How do I deploy OTA system updates on reComputer?",
    "zh": "reComputer 如何部署 OTA 系统更新？"
   },
   "a": {
    "en": "Official OTA deployment tutorial: [reComputer OTA deployment](https://wiki.seeedstudio.com/cn/deploy_ota_on_recomputer/#设备端-ota-流程)",
    "zh": "官方 OTA 部署教程：[reComputer OTA 部署](https://wiki.seeedstudio.com/cn/deploy_ota_on_recomputer/#设备端-ota-流程)"
   },
   "meta": []
  },
  {
   "id": "must-jetson-linux-36.4.3-pair-with-6c36af",
   "cat": "software",
   "src": "kb",
   "q": {
    "en": "Must Jetson Linux 36.4.3 pair with JetPack 6.2?",
    "zh": "Jetson Linux 36.4.3 是否必须对应 JetPack 6.2？"
   },
   "a": {
    "en": "No. JetPack 6.2.3 corresponds to Jetson Linux 36.5.2, and each system release maps to one 36.x version by default.",
    "zh": "不是。JetPack 6.2.3 对应的 Jetson Linux 版本是 36.5.2，每个系统版本默认对应一个 36.x 版本。"
   },
   "meta": []
  },
  {
   "id": "wiki-upgrade-without-apt",
   "cat": "software",
   "src": "wiki",
   "q": {
    "en": "If apt upgrade is off limits, how do I upgrade packages — and am I exposed without it?",
    "zh": "如果不能执行 apt upgrade，该如何升级软件包？不升级会带来安全风险吗？"
   },
   "a": {
    "en": "Hold the kernel and L4T packages and update user-space packages selectively instead of a blanket upgrade. Full guide: [upgrading software packages on Jetson](https://wiki.seeedstudio.com/upgrade_software_packages_for_jetson/).",
    "zh": "对内核与 L4T 相关包执行 hold，再按需选择性升级用户态软件包，而不是整体升级。完整教程：[Jetson 软件包升级](https://wiki.seeedstudio.com/cn/upgrade_software_packages_for_jetson/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/upgrade_software_packages_for_jetson/"
  },
  {
   "id": "wiki-seeed-bsp-changes",
   "cat": "software",
   "src": "wiki",
   "q": {
    "en": "What does Seeed change in the NVIDIA Jetson BSP?",
    "zh": "Seeed 对 NVIDIA Jetson BSP 做了哪些修改？"
   },
   "a": {
    "en": "Seeed's BSP adds carrier-board device trees, pinmux, power and peripheral drivers on top of the NVIDIA L4T release. Full guide: [differences from the NVIDIA L4T BSP](https://wiki.seeedstudio.com/differences_of_l4t_between_seeed_and_nvidia/).",
    "zh": "Seeed 的 BSP 在 NVIDIA L4T 版本之上增加了载板设备树、pinmux、电源与外设驱动。完整教程：[Seeed 与 NVIDIA L4T 的差异](https://wiki.seeedstudio.com/cn/differences_of_l4t_between_seeed_and_nvidia/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/differences_of_l4t_between_seeed_and_nvidia/"
  },
  {
   "id": "wiki-build-bsp",
   "cat": "software",
   "src": "wiki",
   "q": {
    "en": "How do I build the Seeed Jetson BSP source project?",
    "zh": "如何构建 Seeed Jetson BSP 源码工程？"
   },
   "a": {
    "en": "Clone the BSP, install the cross-compilation dependencies, then build the kernel, device tree and rootfs targets. Full guide: [building the Seeed Jetson BSP](https://wiki.seeedstudio.com/how_to_build_the_source_code_project_for_seeed_jetson_bsp/).",
    "zh": "克隆 BSP、安装交叉编译依赖，然后构建内核、设备树和 rootfs 目标。完整教程：[构建 Seeed Jetson BSP](https://wiki.seeedstudio.com/cn/how_to_build_the_source_code_project_for_seeed_jetson_bsp/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/how_to_build_the_source_code_project_for_seeed_jetson_bsp/"
  },
  {
   "id": "wiki-jetpack72-inference",
   "cat": "software",
   "src": "wiki",
   "q": {
    "en": "What does JetPack 7.2 change for AGX Orin inference performance?",
    "zh": "JetPack 7.2 为 Jetson AGX Orin 的推理性能带来了哪些变化？"
   },
   "a": {
    "en": "The deep dive measures TensorRT and CUDA throughput on AGX Orin under JetPack 7.2 against earlier releases. Full guide: [JetPack 7.2 deep dive](https://wiki.seeedstudio.com/jetpack72_deep_dive/).",
    "zh": "这份深入测试对比了 JetPack 7.2 与之前版本在 AGX Orin 上的 TensorRT 与 CUDA 吞吐。完整教程：[JetPack 7.2 深入解析](https://wiki.seeedstudio.com/cn/jetpack72_deep_dive/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/jetpack72_deep_dive/"
  },
  {
   "id": "wiki-deploy-models",
   "cat": "software",
   "src": "wiki",
   "q": {
    "en": "Which AI models can I run on a Jetson device, and how do I deploy them?",
    "zh": "在 Jetson 设备上可以部署哪些 AI 模型，如何部署？"
   },
   "a": {
    "en": "The guide covers the model families that run well on each Jetson generation and the deployment path for each — containers, TensorRT engines or Ollama. Full guide: [deploying AI models on Jetson](https://wiki.seeedstudio.com/ai_robotics_deploy_ai_models_on_jetson/).",
    "zh": "教程覆盖各代 Jetson 上运行良好的模型系列，以及对应的部署方式 —— 容器、TensorRT 引擎或 Ollama。完整教程：[在 Jetson 上部署 AI 模型](https://wiki.seeedstudio.com/cn/ai_robotics_deploy_ai_models_on_jetson/)."
   },
   "meta": [],
   "url": "https://wiki.seeedstudio.com/ai_robotics_deploy_ai_models_on_jetson/"
  },
  {
   "id": "should-i-do-before-sending-a-22aef6",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "What should I do before sending a device back for RMA?",
    "zh": "设备返修寄回前需要做哪些准备？数据会保留吗？"
   },
   "a": {
    "en": "Before shipping the device, check whether it holds important data; if the SSD contains important data, back it up yourself before returning the device. Data recovery is not covered by after-sales service, and RMA, flashing, re-imaging or diagnostic inspection **may affect the data on the original system drive**.\n\nSubmit the RMA request through the customer service of the platform where the device was purchased. For orders paid by company-to-company transfer (invoice only), contact the sales or B2B contact person handling the order. For RMA progress, contact customer service directly.",
    "zh": "寄回前先确认设备里是否有重要数据；如果 SSD 中存有重要数据，应在寄回前自行备份。数据恢复不在售后范围内，且返修、刷机、重新烧录或售后检测**可能影响原系统盘数据**。\n\n申请返修请通过原购买平台的客服提交。通过公对公转账采购（仅提供发票）的客户，需联系对接的销售或对公业务人员。售后进度请直接联系客服查询。"
   },
   "meta": []
  },
  {
   "id": "request-an-rma-for-jetson-orin-b21e85",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "How do I request an RMA for Jetson Orin NX? What is the process for B2B orders?",
    "zh": "Jetson Orin NX 如何申请返修？B2B 采购怎么走售后？"
   },
   "a": {
    "en": "RMA process:\n\n1. Contact platform customer service;\n2. Customer service creates an after-sales ticket, which requires the order number;\n3. Hardware faults within the warranty period (such as damaged pins or a failed serial/I2C interface) are repaired free of charge.\n\nFor B2B orders (company-to-company transfer, invoice only): obtain the order number from the B2B contact person, since the after-sales ticket cannot be created without it.",
    "zh": "返修流程：\n\n1. 联系平台客服；\n2. 客服会创建售后工单，需要提供订单号；\n3. 保修期内的硬件故障（如引脚损坏、串口/I2C 失效）可免费返修。\n\nB2B 渠道（公对公转账，仅有发票）：需联系对公对接人员获取订单号，售后流程需要订单号才能创建工单。"
   },
   "meta": [
    {
     "en": "Jetson Orin NX (B2B)",
     "zh": "Jetson Orin NX（B2B）"
    }
   ]
  },
  {
   "id": "process-for-returning-a-jetson-device-6e143f",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "What is the process for returning a Jetson device for repair?",
    "zh": "Jetson 设备返厂维修的流程是什么？"
   },
   "a": {
    "en": "Contact the online customer service of the platform where the device was purchased and describe the problem.\n\nCustomer service arranges the return for repair; provide your shipping address and send the device back.\n\nIf the device was purchased by company-to-company transfer, contact customer service with the invoice.",
    "zh": "联系购买平台的线上客服，反馈设备的问题描述。\n\n客服会安排返厂维修，提供收货地址即可寄回。\n\n如果是公对公转账采购，凭发票联系客服处理。"
   },
   "meta": []
  },
  {
   "id": "check-the-inspection-progress-of-a-83f8fd",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "How do I check the inspection progress of a device sent back for RMA?",
    "zh": "寄回返修的设备如何查询检测进度？"
   },
   "a": {
    "en": "Ask the customer service of the purchase platform for RMA progress.\n\nRMA usually takes more than one week; if there is no news for a long time, follow up with customer service.",
    "zh": "返修进度请向购买平台的客服查询。\n\n返修周期通常在一周以上，若长时间没有消息，可主动联系客服跟进。"
   },
   "meta": []
  },
  {
   "id": "ssd-failed-and-the-device-will-edb882",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "The SSD failed and the device will not boot. How do I recover the data, and how do I back up before RMA?",
    "zh": "SSD 损坏导致无法开机，里面的数据如何恢复？返修前怎么备份？"
   },
   "a": {
    "en": "If the SSD is still readable, buy an M.2 NVMe enclosure, remove the SSD and mount it on a PC to copy the data out.\n\nIf the SSD is damaged and unreadable, data recovery is difficult; when returning the device, ask customer service whether recovery can be attempted.\n\nAlways back up important data before RMA: flashing or repair may cause data loss.",
    "zh": "如果 SSD 还能读取，购买一个 M.2 NVMe 固态硬盘盒，将 SSD 拆下挂载到 PC 上拷出数据。\n\n如果 SSD 已损坏无法读取，数据恢复难度较大，寄回时可与客服沟通能否尝试恢复。\n\n返修前务必先备份重要数据，刷机或返修可能导致数据丢失。"
   },
   "meta": []
  },
  {
   "id": "after-sales-process-differ-between-a592c5",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "Does the after-sales process differ between hardware models?",
    "zh": "不同硬件型号的售后流程有区别吗？"
   },
   "a": {
    "en": "Different hardware follows different after-sales processes. Qualifying NVIDIA official kits are sent directly to NVIDIA for service.\n\nSeeed-developed products are serviced directly by Seeed.",
    "zh": "硬件不同，售后流程也不同。满足要求的 NVIDIA 官方套件售后会直接寄给 NVIDIA 处理。\n\nSeeed 自研产品的售后由 Seeed 直接处理。"
   },
   "meta": []
  },
  {
   "id": "request-repair-for-a-shorted-mainboard-216bed",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "How do I request repair for a shorted mainboard or a broken USB-A port?",
    "zh": "主板短路或 USB-A 口损坏，如何申请售后维修？"
   },
   "a": {
    "en": "After-sales service first requires the exact hardware model. One Seeed model may have several versions, so photograph the labelled side of the product packaging to confirm the specific model.\n\nPurchase records must be queried through the customer service of the purchase channel; once the order number is provided, the corresponding after-sales process can be checked.\n\nAfter confirming the model, contact your sales contact or customer service to arrange the return.",
    "zh": "售后需先确认硬件产品型号。Seeed 同一型号可能有多个版本，需拍摄产品外包装贴有标签的那一面来确认具体型号。\n\n购买记录需通过购买渠道的客服查询；提供订单号后，可查询对应的售后流程。\n\n确认型号后联系对接销售或客服安排返修。"
   },
   "meta": []
  },
  {
   "id": "serial-port-failed-during-use-how-8cc56a",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "The serial port failed during use. How do I get it repaired?",
    "zh": "串口在使用过程中损坏，如何返修？"
   },
   "a": {
    "en": "In the RMA request, state whether the interface is damaged and whether serial communication worked before. If the pins burned out during use, contact your sales contact directly to arrange the return.\n\nBefore returning the device, describe the exact symptom and how it was used previously to help the factory assess it.",
    "zh": "申请返修时需说明：接口是否已损坏、此前串口通信是否成功过。若确认是使用过程中引脚烧坏，请直接联系对接的销售安排返修。\n\n返修前建议提供接口损坏的具体现象和之前的使用情况，便于工厂判断。"
   },
   "meta": []
  },
  {
   "id": "send-the-device-back-to-have-88ab8f",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "Can I send the device back to have the SSD re-flashed if flashing it myself is inconvenient?",
    "zh": "SSD 刷机不方便自己操作，能否寄回重新烧录？"
   },
   "a": {
    "en": "Contact customer service to send the device back for re-flashing. To do it yourself, SSD flashing requires tools such as an SD card reader.",
    "zh": "可以联系客服寄回重新烧录。若想自己操作，SSD 刷机需要准备 SD 读卡器等工具。"
   },
   "meta": []
  },
  {
   "id": "device-smells-burnt-when-powered-on-7fab07",
   "cat": "support",
   "src": "kb",
   "q": {
    "en": "The device smells burnt when powered on. Does it need to go back for repair?",
    "zh": "设备开机有烧焦味，是否需要返厂？"
   },
   "a": {
    "en": "A burnt smell usually means a component has burned out, which the user cannot handle: power off immediately and contact customer service to arrange an inspection return.",
    "zh": "有烧焦味通常意味着有元件烧毁，用户无法自行处理：请立即断电，联系客服安排寄回检测。"
   },
   "meta": []
  },
  {
   "id": "reserver-industrial-j501-carrier-board-192782",
   "cat": "spec",
   "src": "kb",
   "q": {
    "en": "Is the reServer Industrial J501 carrier board compatible with the Jetson AGX Orin industrial module?",
    "zh": "reServer Industrial J501 载板是否兼容 Jetson AGX Orin 工业版模块？"
   },
   "a": {
    "en": "Compatible. The reServer Industrial J501 carrier board supports the NVIDIA Jetson AGX Orin series modules, including the 64GB, 32GB and industrial variants; for the industrial variant (64G) the verified firmware is `mfi_reserver-agx-orin-indu-64g-36.4.3-j501x-09-11.tar.gz` (based on L4T 36.4.3, which has passed official stable testing).",
    "zh": "兼容。reServer Industrial J501 载板支持 NVIDIA Jetson AGX Orin 系列模块，包含 64GB / 32GB / 工业版三种模组；工业版（64G）已验证固件 `mfi_reserver-agx-orin-indu-64g-36.4.3-j501x-09-11.tar.gz`（基于 L4T 36.4.3，已通过官方稳定测试）。"
   },
   "meta": [
    {
     "en": "J501",
     "zh": "J501"
    }
   ]
  },
  {
   "id": "specifications-of-the-seeed-studio-128gb-1d0f97",
   "cat": "spec",
   "src": "kb",
   "q": {
    "en": "What are the specifications of the Seeed Studio 128GB NVMe SSD (SKU 112990226)?",
    "zh": "Seeed Studio 128GB NVMe SSD（SKU 112990226）的规格是什么？"
   },
   "a": {
    "en": "The SSD is M.2 2280 NVMe with a PCIe Gen3x4 interface, compliant with NVMe 1.4 and supporting Host Memory Buffer. The 128GB version provides 1600MB/s sequential read and 930MB/s sequential write, with 119.24GB unformatted capacity.\n\n- [Datasheet](https://files.seeedstudio.com/Bazaar/product_pdf/112990226.pdf)\n- [Product page](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)\n- [RoHS certificate](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/112990226-ROHS.pdf)",
    "zh": "该 SSD 为 M.2 2280 NVMe，PCIe Gen3x4 接口，符合 NVMe 1.4，支持主机内存缓冲。128GB 版本顺序读 1600MB/s，顺序写 930MB/s，未格式化容量 119.24GB。\n\n- [数据手册](https://files.seeedstudio.com/Bazaar/product_pdf/112990226.pdf)\n- [产品页](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)\n- [RoHS 证书](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/112990226-ROHS.pdf)"
   },
   "meta": []
  }
 ]
};
