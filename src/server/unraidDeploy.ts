export function generateUnraidCommunityAppsXml(port = 3000): string {
  return `<?xml version="1.0"?>
<Container version="2">
  <Name>aoostar-design-studio</Name>
  <Repository>ghcr.io/joshc1994/aoostar-design-studio:latest</Repository>
  <Registry>https://github.com/JoshC1994/Aoostar-Design-Studio/pkgs/container/aoostar-design-studio</Registry>
  <Network>bridge</Network>
  <MyIP/>
  <Shell>bash</Shell>
  <Privileged>false</Privileged>
  <Support>https://github.com/JoshC1994/Aoostar-Design-Studio/issues</Support>
  <Project>https://github.com/JoshC1994/Aoostar-Design-Studio</Project>
  <License>MIT</License>
  <Overview>Open-source, local-first 960x376 USB-UART secondary LCD designer and multi-OS telemetry dashboard for Aoostar NAS hardware (WTR MAX and GEM12+ PRO, USB ID 0416:90A1). Includes drag-and-drop screen design, dual Plotly.js (MIT) and ApexCharts charting, accurate Unraid disk standby detection, smart sleep/wake rules, animated GIF playback, and local authentication with zero cloud dependencies.</Overview>
  <Category>Tools:System</Category>
  <ExtraSearchTerms>aoostar lcd display screen panel wtr max gem12 nas dashboard plotly apexcharts truenas hexos design studio</ExtraSearchTerms>
  <MinVer>6.12.0</MinVer>
  <WebUI>http://[IP]:[PORT:${port}]/</WebUI>
  <TemplateURL>https://raw.githubusercontent.com/JoshC1994/Aoostar-Design-Studio/main/templates/aoostar-design-studio.xml</TemplateURL>
  <Icon>https://raw.githubusercontent.com/JoshC1994/Aoostar-Design-Studio/main/icon.png</Icon>
  <ExtraParams>--device=/dev/ttyACM0:/dev/ttyACM0 --group-add=20</ExtraParams>
  <DonateText>Support Aoostar Design Studio development</DonateText>
  <DonateLink>https://buymeacoffee.com/M50wCmpncp</DonateLink>
  <Requires>An Aoostar secondary USB-UART display (/dev/ttyACM0, VID 0x0416 PID 0x90A1). Works standalone in preview mode even if no display is attached.</Requires>
  <Config Name="WebUI Port" Target="3000" Default="${port}" Mode="tcp" Description="Web interface port" Type="Port" Display="always" Required="true" Mask="false">${port}</Config>
  <Config Name="Config &amp; Custom Images" Target="/app/data" Default="/mnt/user/appdata/aoostar-design-studio" Mode="rw" Description="Persistent config (0600), hashed credentials (credentials.json, 0600), and uploaded raster/video media" Type="Path" Display="always" Required="true" Mask="false">/mnt/user/appdata/aoostar-design-studio</Config>
  <Config Name="Docker Socket (Optional)" Target="/var/run/docker.sock" Default="/var/run/docker.sock" Mode="ro" Description="Read-only Docker socket or tecnativa/docker-socket-proxy" Type="Path" Display="always" Required="false" Mask="false">/var/run/docker.sock</Config>
  <Config Name="Unraid emhttp State" Target="/var/local/emhttp" Default="/var/local/emhttp" Mode="ro" Description="Read-only Unraid array state" Type="Path" Display="always" Required="false" Mask="false">/var/local/emhttp</Config>
  <Config Name="Hardware Sensors (hwmon)" Target="/sys/class/hwmon" Default="/sys/class/hwmon" Mode="ro" Description="Read-only Linux hwmon sensor telemetry" Type="Path" Display="always" Required="false" Mask="false">/sys/class/hwmon</Config>
  <Config Name="Enable Serial Writes" Target="AOOSTAR_ENABLE_SERIAL_WRITES" Default="false" Mode="" Description="Safety gate: set to true only after validating Dry Run on Diagnostics (or toggle in Settings)" Type="Variable" Display="always" Required="false" Mask="false">false</Config>
  <Config Name="Runtime UID (Optional)" Target="AOOSTAR_UID" Default="1000" Mode="" Description="Non-root UID for the Node process after /app/data ownership repair (default 1000)" Type="Variable" Display="advanced" Required="false" Mask="false">1000</Config>
  <Config Name="Runtime GID (Optional)" Target="AOOSTAR_GID" Default="1000" Mode="" Description="Non-root GID for the Node process after /app/data ownership repair (default 1000)" Type="Variable" Display="advanced" Required="false" Mask="false">1000</Config>
  <Config Name="Allowed Host Headers" Target="AOOSTAR_ALLOWED_HOSTS" Default="" Mode="" Description="Comma-separated hostnames for reverse proxy access (e.g. lcd.unraid.local)" Type="Variable" Display="advanced" Required="false" Mask="false"/>
</Container>`;
}

export function generateDockerCompose(): string {
  return `services:
  aoostar-design-studio:
    image: ghcr.io/joshc1994/aoostar-design-studio:latest
    container_name: aoostar-design-studio
    restart: unless-stopped
    labels:
      - "net.unraid.docker.icon=https://raw.githubusercontent.com/JoshC1994/Aoostar-Design-Studio/main/icon.png"
      - "net.unraid.docker.webui=http://[IP]:[PORT:3000]/"
      - "net.unraid.docker.shell=bash"
    ports:
      - "3000:3000"
    group_add:
      - "20"
    environment:
      - NODE_ENV=production
      - PORT=3000
      - AOOSTAR_BIND=0.0.0.0
      - AOOSTAR_ENABLE_SERIAL_WRITES=false
      # Optional: override runtime UID/GID after /app/data ownership repair (default 1000:1000)
      # - AOOSTAR_UID=1000
      # - AOOSTAR_GID=1000
      # Optional: override initial admin/admin login (also configurable in Settings > Security)
      # - AOOSTAR_ADMIN_USER=admin
      # - AOOSTAR_ADMIN_PASSWORD=change-me
      # Optional: allow default admin/admin login over public IPs (not recommended)
      # - AOOSTAR_ALLOW_DEFAULT_PASSWORD_PUBLIC=false
      # Optional: restrict LAN hostnames if using a reverse proxy
      # - AOOSTAR_ALLOWED_HOSTS=lcd.nas.local
      # - AOOSTAR_TRUST_PROXY=true
    devices:
      - /dev/ttyACM0:/dev/ttyACM0
    volumes:
      - ./appdata:/app/data
      - /etc/os-release:/host/etc/os-release:ro
      - /sys/class/hwmon:/sys/class/hwmon:ro
      - /var/run/docker.sock:/var/run/docker.sock:ro
      # Unraid only (uncomment on Unraid hosts for native array/parity state):
      # - /var/local/emhttp:/var/local/emhttp:ro
`;
}
