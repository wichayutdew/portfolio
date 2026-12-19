import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import NavBar from '../components/common/navBar';
import Footer from '../components/common/footer';
import Logo from '../components/common/logo';
import INFO from '../data/user';
import './styles/projects.css';
import './styles/homelabbing.css';

const Homelabbing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-content">
      <Helmet>
        <title>{`Getting Started with Homelabbing | ${INFO.main.title}`}</title>
        <meta
          name="description"
          content="Set up your first home server, run a service, and learn how to reach it remotely and restore it from a backup."
        />
      </Helmet>
      <NavBar active="articles" />
      <div className="content-wrapper">
        <div className="projects-logo-container">
          <div className="projects-logo">
            <Logo width={46} />
          </div>
        </div>
        <main className="projects-container">
          <article className="homelab-article">
            <Link to="/articles">Back to articles</Link>
            <h1>Getting Started with Homelabbing</h1>
            <p>
              A homelab is a small environment you run at home to learn how
              servers, networking, and self-hosted applications work. A useful
              first lab fits on one machine and runs one service you actually
              want to use. A shared file space is a good example because it
              gives you a reason to learn storage, backups, and remote access.
            </p>
            <h2>Start with one machine</h2>
            <p>
              A spare mini PC or desktop is enough to get started. Give it a
              wired connection if you can, and keep a keyboard and monitor
              available while you set it up. Having a way to reach the machine
              directly makes it easier to recover from a network change.
            </p>
            <p>
              If you want to run separate environments, Proxmox VE gives you a
              way to manage virtual machines and containers on the same host.
              Start with one Linux VM. Give it a name, write down how you reach
              it, and check that you can reconnect after a reboot.{' '}
              <a href="https://www.proxmox.com/en/products/proxmox-virtual-environment/overview">
                Proxmox VE overview
              </a>
            </p>
            <h2>Pick one service and use it locally</h2>
            <p>
              Nextcloud is a useful starting point if you want to sync and share
              files. Set it up in your VM and open it from a second device on
              your home network. Upload a test file, download it again, and
              restart the VM to confirm the service comes back. Use test data
              while you are learning how the install works.
            </p>
            <p>
              Write down where it keeps its data and configuration, which
              database it uses, and how you start and stop it. Those notes will
              matter when you update it or need to move it.
            </p>
            <h2>Add remote access once local access works</h2>
            <p>
              If you need to reach the lab while away from home, connect your
              own devices through a private network such as Tailscale. Keep the
              management interface off the public internet and give access only
              to the devices and people who need it. Test from your phone on
              mobile data so you know the connection also works away from your
              home Wi-Fi.{' '}
              <a href="https://tailscale.com/use-cases/homelab">
                Tailscale homelab documentation
              </a>
            </p>
            <p>
              When something fails, start with the VM, then try another device
              on the home network, then try remote access. That order helps you
              tell whether to look at the application, your local network, or
              the remote connection.
            </p>
            <h2>Practice a restore before storing important files</h2>
            <p>
              Keep a backup on a different device or storage location from the
              host. For Nextcloud, follow its backup guide for the application
              data, configuration, database, and any custom apps or themes you
              use. Restore into a spare VM and check that you can sign in and
              recover a test file.{' '}
              <a href="https://docs.nextcloud.com/server/stable/admin_manual/maintenance/backup.html">
                Nextcloud backup guide
              </a>
            </p>
            <p>
              Once you can restart, reach, and restore your first service, add
              the next one. Each new service is another thing to patch and back
              up, so start with one you’ll use often enough to notice when it
              breaks.
            </p>
          </article>
        </main>
        <div className="page-footer">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Homelabbing;
